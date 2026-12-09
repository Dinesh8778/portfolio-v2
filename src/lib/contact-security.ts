export const MAX_CONTACT_BODY_BYTES = 16 * 1024;
export const RATE_LIMIT_WINDOW_SECONDS = 15 * 60;
export const RATE_LIMIT_MAX_REQUESTS = 5;

const SINGLE_LINE_CONTROL_REGEX = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/;
const MESSAGE_CONTROL_REGEX =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/;
const EMAIL_REGEX =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,63}$/;

export interface ValidatedContactPayload {
  name: string;
  email: string;
  message: string;
}

export type ValidationResult =
  | { ok: true; data: ValidatedContactPayload }
  | { ok: false; status: number; error: string };

export type BodyReadResult =
  | { ok: true; data: unknown }
  | { ok: false; status: number; error: string };

/**
 * Escapes HTML special characters to prevent HTML/XSS injection in emails.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/`/g, "&#96;");
}

/**
 * Checks whether a single-line header/text value contains CR, LF, NUL, or control characters.
 */
export function containsControlChars(input: string): boolean {
  return SINGLE_LINE_CONTROL_REGEX.test(input);
}

/**
 * Streams and parses a JSON request body while strictly enforcing maxBytes
 * even when Content-Length is omitted or spoofed.
 */
export async function readJsonBodyWithLimit(
  request: Request,
  maxBytes: number = MAX_CONTACT_BODY_BYTES
): Promise<BodyReadResult> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "Request body exceeds maximum allowed size.",
      };
    }
  }

  let rawText: string;

  if (request.body) {
    const reader = request.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > maxBytes) {
            await reader.cancel().catch(() => {});
            return {
              ok: false,
              status: 413,
              error: "Request body exceeds maximum allowed size.",
            };
          }
          chunks.push(value);
        }
      }
    } finally {
      reader.releaseLock();
    }

    const merged = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    rawText = new TextDecoder().decode(merged);
  } else {
    rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "Request body exceeds maximum allowed size.",
      };
    }
  }

  try {
    return { ok: true, data: JSON.parse(rawText) };
  } catch {
    return { ok: false, status: 400, error: "Invalid JSON payload." };
  }
}

/**
 * Validates and normalizes the incoming contact form JSON payload.
 */
export function validateContactPayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, status: 400, error: "Invalid request payload." };
  }

  const record = raw as Record<string, unknown>;

  if (
    typeof record.website === "string" &&
    record.website.trim().length > 0
  ) {
    return { ok: false, status: 400, error: "Invalid submission." };
  }

  const { name, email, message } = record;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return {
      ok: false,
      status: 400,
      error: "Name, email, and message must be text values.",
    };
  }

  if (containsControlChars(name) || containsControlChars(email)) {
    return {
      ok: false,
      status: 400,
      error: "Invalid characters in name or email.",
    };
  }

  const normalizedMessage = message.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  if (MESSAGE_CONTROL_REGEX.test(normalizedMessage)) {
    return {
      ok: false,
      status: 400,
      error: "Message contains unsupported control characters.",
    };
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedMessage = normalizedMessage.trim();

  if (trimmedName.length < 2 || trimmedName.length > 100) {
    return {
      ok: false,
      status: 400,
      error: "Name must be between 2 and 100 characters.",
    };
  }

  if (
    trimmedEmail.length < 5 ||
    trimmedEmail.length > 254 ||
    !EMAIL_REGEX.test(trimmedEmail)
  ) {
    return {
      ok: false,
      status: 400,
      error: "Please provide a valid email address.",
    };
  }

  if (trimmedMessage.length < 10 || trimmedMessage.length > 5000) {
    return {
      ok: false,
      status: 400,
      error: "Message must be between 10 and 5000 characters.",
    };
  }

  return {
    ok: true,
    data: {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    },
  };
}

/**
 * Extracts a client identifier from standard edge/proxy headers.
 */
export function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return "anonymous";
}

export interface RateLimitResult {
  allowed: boolean;
  configured: boolean;
  mode: "enforced" | "unconfigured" | "unavailable";
  status?: 429 | 503;
  remaining?: number;
  retryAfterSeconds?: number;
}

/**
 * Enforces distributed fixed-window rate limiting via Upstash Redis REST API.
 * - When Upstash is configured and unreachable/errors, fails closed (503) unless CONTACT_RATE_LIMIT_FAIL_OPEN=true.
 * - When Upstash is unconfigured, fails closed (503) if CONTACT_REQUIRE_RATE_LIMIT=true, otherwise marks mode="unconfigured".
 */
export async function checkDistributedRateLimit(
  clientIp: string,
  env: Record<string, string | undefined> = process.env,
  fetchFn: typeof fetch = fetch
): Promise<RateLimitResult> {
  const url = env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const token = env.UPSTASH_REDIS_REST_TOKEN?.trim();
  const requireRateLimit = env.CONTACT_REQUIRE_RATE_LIMIT === "true";
  const failOpen = env.CONTACT_RATE_LIMIT_FAIL_OPEN === "true";

  if (!url || !token) {
    if (requireRateLimit) {
      console.error(
        "Contact rate limiting is required (CONTACT_REQUIRE_RATE_LIMIT=true) but Upstash credentials are missing."
      );
      return {
        allowed: false,
        configured: false,
        mode: "unconfigured",
        status: 503,
      };
    }
    return { allowed: true, configured: false, mode: "unconfigured" };
  }

  const bucket = Math.floor(Date.now() / (RATE_LIMIT_WINDOW_SECONDS * 1000));
  const safeIp = clientIp.replace(/[^a-zA-Z0-9.:_-]/g, "_").slice(0, 64);
  const key = `contact_rl:${safeIp}:${bucket}`;

  try {
    const res = await fetchFn(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, RATE_LIMIT_WINDOW_SECONDS, "NX"],
      ]),
      signal: AbortSignal.timeout(3000),
    });

    if (!res.ok) {
      console.error("Rate limiter upstream returned non-OK status:", res.status);
      return failOpen
        ? { allowed: true, configured: true, mode: "unavailable" }
        : {
            allowed: false,
            configured: true,
            mode: "unavailable",
            status: 503,
            retryAfterSeconds: 60,
          };
    }

    const results: unknown = await res.json();
    if (
      Array.isArray(results) &&
      results[0] &&
      typeof (results[0] as { result?: unknown }).result === "number"
    ) {
      const count = (results[0] as { result: number }).result;
      if (count > RATE_LIMIT_MAX_REQUESTS) {
        return {
          allowed: false,
          configured: true,
          mode: "enforced",
          status: 429,
          remaining: 0,
          retryAfterSeconds: RATE_LIMIT_WINDOW_SECONDS,
        };
      }
      return {
        allowed: true,
        configured: true,
        mode: "enforced",
        remaining: Math.max(0, RATE_LIMIT_MAX_REQUESTS - count),
      };
    }

    console.error("Unexpected response payload from Upstash rate limiter.");
    return failOpen
      ? { allowed: true, configured: true, mode: "unavailable" }
      : {
          allowed: false,
          configured: true,
          mode: "unavailable",
          status: 503,
          retryAfterSeconds: 60,
        };
  } catch (err) {
    console.error("Rate limiter request failed:", err);
    return failOpen
      ? { allowed: true, configured: true, mode: "unavailable" }
      : {
          allowed: false,
          configured: true,
          mode: "unavailable",
          status: 503,
          retryAfterSeconds: 60,
        };
  }
}

/**
 * Builds an HTML-safe email body and plain-text fallback for contact submissions.
 */
export function buildContactEmailContent(payload: ValidatedContactPayload): {
  subject: string;
  html: string;
  text: string;
} {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeMessageHtml = escapeHtml(payload.message).replace(/\n/g, "<br>");

  return {
    subject: `Portfolio Contact from ${payload.name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Message:</strong></p>
      <p>${safeMessageHtml}</p>
    `.trim(),
    text: `New Contact Form Submission\n\nName: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`,
  };
}
