import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildContactEmailContent,
  checkDistributedRateLimit,
  escapeHtml,
  MAX_CONTACT_BODY_BYTES,
  RATE_LIMIT_MAX_REQUESTS,
  readJsonBodyWithLimit,
  validateContactPayload,
} from "../src/lib/contact-security.ts";
import { POST } from "../src/app/api/contact/route.ts";

describe("contact-security", () => {
  it("escapes HTML special characters in email content", () => {
    const raw = `<script>alert("xss")</script> & 'test' \`code\``;
    const escaped = escapeHtml(raw);
    assert.equal(escaped.includes("<script>"), false);
    assert.equal(escaped.includes("&lt;script&gt;"), true);
    assert.equal(escaped.includes("&quot;xss&quot;"), true);
    assert.equal(escaped.includes("&#39;test&#39;"), true);
    assert.equal(escaped.includes("&#96;code&#96;"), true);
  });

  it("escapes user-controlled values in built HTML email", () => {
    const result = buildContactEmailContent({
      name: "Alice <img src=x onerror=alert(1)>",
      email: "alice@example.com",
      message: "Hello\n<b>World</b>",
    });

    assert.equal(result.html.includes("<img"), false);
    assert.equal(result.html.includes("<b>World</b>"), false);
    assert.equal(result.html.includes("&lt;img"), true);
    assert.equal(result.html.includes("Hello<br>&lt;b&gt;World&lt;/b&gt;"), true);
  });

  it("rejects CRLF, Unicode line separators, and control characters in name and email", () => {
    const crlfName = validateContactPayload({
      name: "Alice\r\nBcc: evil@attacker.com",
      email: "alice@example.com",
      message: "Valid message body here.",
    });
    assert.equal(crlfName.ok, false);

    const crlfEmail = validateContactPayload({
      name: "Alice",
      email: "alice@example.com\nBcc: evil@attacker.com",
      message: "Valid message body here.",
    });
    assert.equal(crlfEmail.ok, false);

    const unicodeSep = validateContactPayload({
      name: "Alice\u2028Bob",
      email: "alice@example.com",
      message: "Valid message body here.",
    });
    assert.equal(unicodeSep.ok, false);
  });

  it("rejects invalid emails, short/long messages, and honeypot submissions", () => {
    const badEmail = validateContactPayload({
      name: "Alice",
      email: "not-an-email",
      message: "Valid message body here.",
    });
    assert.equal(badEmail.ok, false);

    const shortMsg = validateContactPayload({
      name: "Alice",
      email: "alice@example.com",
      message: "hi",
    });
    assert.equal(shortMsg.ok, false);

    const longMsg = validateContactPayload({
      name: "Alice",
      email: "alice@example.com",
      message: "a".repeat(5001),
    });
    assert.equal(longMsg.ok, false);

    const honeypot = validateContactPayload({
      name: "Alice",
      email: "alice@example.com",
      message: "Valid message body here.",
      website: "https://spam.example",
    });
    assert.equal(honeypot.ok, false);
  });

  it("enforces streaming byte limits even when Content-Length is missing or spoofed", async () => {
    const oversizedChunk = new TextEncoder().encode(
      JSON.stringify({
        name: "Alice",
        email: "alice@example.com",
        message: "x".repeat(MAX_CONTACT_BODY_BYTES + 200),
      })
    );

    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(oversizedChunk.slice(0, 4096));
        controller.enqueue(oversizedChunk.slice(4096));
        controller.close();
      },
    });

    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "content-length": "50", // spoofed small Content-Length
      },
      body: stream,
      // @ts-expect-error Node fetch Request duplex option
      duplex: "half",
    });

    const result = await readJsonBodyWithLimit(req, MAX_CONTACT_BODY_BYTES);
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.status, 413);
    }
  });

  it("enforces explicit Upstash rate limit policies (enforced, fail-closed 503, and require-rate-limit)", async () => {
    const unconfiguredAllowed = await checkDistributedRateLimit("127.0.0.1", {});
    assert.equal(unconfiguredAllowed.allowed, true);
    assert.equal(unconfiguredAllowed.mode, "unconfigured");

    const unconfiguredStrict = await checkDistributedRateLimit("127.0.0.1", {
      CONTACT_REQUIRE_RATE_LIMIT: "true",
    });
    assert.equal(unconfiguredStrict.allowed, false);
    assert.equal(unconfiguredStrict.status, 503);

    const mockEnv = {
      UPSTASH_REDIS_REST_URL: "https://mock-upstash.example",
      UPSTASH_REDIS_REST_TOKEN: "secret-token",
    };

    const allowedRes = await checkDistributedRateLimit(
      "203.0.113.1",
      mockEnv,
      async () =>
        new Response(JSON.stringify([{ result: 2 }, { result: 1 }]), {
          status: 200,
        })
    );
    assert.equal(allowedRes.allowed, true);
    assert.equal(allowedRes.mode, "enforced");
    assert.equal(allowedRes.remaining, RATE_LIMIT_MAX_REQUESTS - 2);

    const blockedRes = await checkDistributedRateLimit(
      "203.0.113.1",
      mockEnv,
      async () =>
        new Response(
          JSON.stringify([{ result: RATE_LIMIT_MAX_REQUESTS + 1 }, { result: 1 }]),
          { status: 200 }
        )
    );
    assert.equal(blockedRes.allowed, false);
    assert.equal(blockedRes.status, 429);

    // Upstash unreachable -> fail closed (503) by default
    const downRes = await checkDistributedRateLimit(
      "203.0.113.1",
      mockEnv,
      async () => {
        throw new Error("ECONNREFUSED");
      }
    );
    assert.equal(downRes.allowed, false);
    assert.equal(downRes.status, 503);
    assert.equal(downRes.mode, "unavailable");
  });
});

describe("POST /api/contact route", () => {
  it("returns 415 when Content-Type is not application/json", async () => {
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hello",
    });
    const res = await POST(req);
    assert.equal(res.status, 415);
  });

  it("returns 413 when payload exceeds max size", async () => {
    const oversized = "a".repeat(MAX_CONTACT_BODY_BYTES + 100);
    const req = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Alice",
        email: "alice@example.com",
        message: oversized,
      }),
    });
    const res = await POST(req);
    assert.equal(res.status, 413);
  });

  it("returns 400 on malformed JSON or validation failure", async () => {
    const badJsonReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{bad json",
    });
    const badJsonRes = await POST(badJsonReq);
    assert.equal(badJsonRes.status, 400);

    const badFieldReq = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Alice\r\nInject",
        email: "alice@example.com",
        message: "Valid message body here.",
      }),
    });
    const badFieldRes = await POST(badFieldReq);
    assert.equal(badFieldRes.status, 400);
  });

  it("returns 429 with Retry-After when Upstash rate limit is exceeded", async () => {
    const prevUrl = process.env.UPSTASH_REDIS_REST_URL;
    const prevToken = process.env.UPSTASH_REDIS_REST_TOKEN;
    const originalFetch = globalThis.fetch;

    process.env.UPSTASH_REDIS_REST_URL = "https://mock-upstash.example";
    process.env.UPSTASH_REDIS_REST_TOKEN = "mock-token";
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify([{ result: RATE_LIMIT_MAX_REQUESTS + 1 }, { result: 1 }]),
        { status: 200 }
      )) as typeof fetch;

    try {
      const req = new Request("http://localhost/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-real-ip": "198.51.100.42",
        },
        body: JSON.stringify({
          name: "Alice",
          email: "alice@example.com",
          message: "Hello Dinesh, testing rate limit enforcement.",
        }),
      });
      const res = await POST(req);
      assert.equal(res.status, 429);
      assert.equal(Boolean(res.headers.get("retry-after")), true);
      assert.equal(res.headers.get("x-ratelimit-status"), "enforced");
    } finally {
      globalThis.fetch = originalFetch;
      if (prevUrl !== undefined) process.env.UPSTASH_REDIS_REST_URL = prevUrl;
      else delete process.env.UPSTASH_REDIS_REST_URL;
      if (prevToken !== undefined)
        process.env.UPSTASH_REDIS_REST_TOKEN = prevToken;
      else delete process.env.UPSTASH_REDIS_REST_TOKEN;
    }
  });

  it("returns 503 without leaking env details when RESEND_API_KEY is unset", async () => {
    const prevKey = process.env.RESEND_API_KEY;
    const prevRequire = process.env.CONTACT_REQUIRE_RATE_LIMIT;
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_REQUIRE_RATE_LIMIT;
    try {
      const req = new Request("http://localhost/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Alice",
          email: "alice@example.com",
          message: "Hello Dinesh, I want to collaborate on a backend project.",
        }),
      });
      const res = await POST(req);
      assert.equal(res.status, 503);
      const body = (await res.json()) as { error?: string };
      assert.equal(body.error?.includes("RESEND_API_KEY"), false);
    } finally {
      if (prevKey !== undefined) process.env.RESEND_API_KEY = prevKey;
      if (prevRequire !== undefined)
        process.env.CONTACT_REQUIRE_RATE_LIMIT = prevRequire;
    }
  });
});
