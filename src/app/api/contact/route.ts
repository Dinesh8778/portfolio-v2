import { Resend } from "resend";
import {
  buildContactEmailContent,
  checkDistributedRateLimit,
  getClientIp,
  MAX_CONTACT_BODY_BYTES,
  RATE_LIMIT_MAX_REQUESTS,
  readJsonBodyWithLimit,
  validateContactPayload,
} from "@/lib/contact-security";

const CONTACT_RECIPIENT = "dineshkumarselvaraj31@gmail.com";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return Response.json(
        { error: "Content-Type must be application/json." },
        { status: 415 }
      );
    }

    const bodyResult = await readJsonBodyWithLimit(
      request,
      MAX_CONTACT_BODY_BYTES
    );
    if (!bodyResult.ok) {
      return Response.json(
        { error: bodyResult.error },
        { status: bodyResult.status }
      );
    }

    const clientIp = getClientIp(request);
    const rateLimit = await checkDistributedRateLimit(clientIp);
    if (!rateLimit.allowed) {
      const status = rateLimit.status ?? 429;
      const headers: Record<string, string> = {
        "X-RateLimit-Status": rateLimit.mode,
      };
      if (rateLimit.retryAfterSeconds) {
        headers["Retry-After"] = String(rateLimit.retryAfterSeconds);
      }
      return Response.json(
        {
          error:
            status === 503
              ? "Contact service rate limiting is temporarily unavailable. Please try again shortly."
              : "Too many requests. Please try again later.",
        },
        { status, headers }
      );
    }

    const validation = validateContactPayload(bodyResult.data);
    if (!validation.ok) {
      return Response.json(
        { error: validation.error },
        { status: validation.status }
      );
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (!resendKey) {
      console.error("Contact API misconfiguration: RESEND_API_KEY is missing.");
      return Response.json(
        { error: "Contact service is temporarily unavailable." },
        { status: 503 }
      );
    }

    const emailContent = buildContactEmailContent(validation.data);
    const resend = new Resend(resendKey);

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: CONTACT_RECIPIENT,
      replyTo: validation.data.email,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });

    if (error) {
      console.error("Resend delivery failed:", error.name, error.statusCode);
      return Response.json(
        { error: "Failed to deliver message. Please try again later." },
        { status: 502 }
      );
    }

    const responseHeaders: Record<string, string> = {
      "X-RateLimit-Status": rateLimit.mode,
    };
    if (rateLimit.mode === "enforced" && rateLimit.remaining !== undefined) {
      responseHeaders["X-RateLimit-Limit"] = String(RATE_LIMIT_MAX_REQUESTS);
      responseHeaders["X-RateLimit-Remaining"] = String(rateLimit.remaining);
    }

    return Response.json(
      { success: true },
      { status: 200, headers: responseHeaders }
    );
  } catch (err) {
    console.error("Unexpected contact API error:", err);
    return Response.json(
      { error: "Unable to process your request right now." },
      { status: 500 }
    );
  }
}
