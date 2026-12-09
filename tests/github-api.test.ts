import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  fetchGitHubRepos,
  GitHubUpstreamError,
  parseAndValidateGitHubRepos,
} from "../src/lib/github-api.ts";
import { GET } from "../src/app/api/github/route.ts";

describe("github-api", () => {
  it("validates, filters untrusted URLs, and sorts repositories by stars", () => {
    const repos = parseAndValidateGitHubRepos([
      {
        id: 1,
        name: "repo-low",
        description: null,
        html_url: "https://github.com/Dinesh8778/repo-low",
        language: null,
        stargazers_count: 2,
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: 2,
        name: "bad-url-repo",
        description: "malicious",
        html_url: "javascript:alert(1)",
        language: "JS",
        stargazers_count: 999,
        updated_at: "2026-01-01T00:00:00Z",
      },
      {
        id: 3,
        name: "repo-high",
        description: "Top project",
        html_url: "https://github.com/Dinesh8778/repo-high",
        language: "Python",
        stargazers_count: 10,
        updated_at: "2026-02-01T00:00:00Z",
      },
    ]);

    assert.equal(repos.length, 2);
    assert.equal(repos[0].name, "repo-high");
    assert.equal(repos[1].name, "repo-low");
    assert.equal(repos[1].description, "No description provided.");
    assert.equal(repos[1].language, "Code");
  });

  it("throws GitHubUpstreamError on non-array API response", () => {
    assert.throws(
      () => parseAndValidateGitHubRepos({ message: "API rate limit exceeded" }),
      (err: unknown) =>
        err instanceof GitHubUpstreamError && err.status === 502
    );
  });

  it("retries unauthenticated if GITHUB_TOKEN is rejected with 401", async () => {
    let callCount = 0;
    const repos = await fetchGitHubRepos({
      token: "invalid-token",
      fetchFn: async (_url, init) => {
        callCount += 1;
        const headers = init?.headers as Record<string, string> | undefined;
        if (headers?.Authorization) {
          return new Response(JSON.stringify({ message: "Bad credentials" }), {
            status: 401,
          });
        }
        return new Response(
          JSON.stringify([
            {
              id: 10,
              name: "personal-archive",
              description: "File manager",
              html_url: "https://github.com/Dinesh8778/personal-archive",
              language: "JavaScript",
              stargazers_count: 3,
              updated_at: "2026-12-01T00:00:00Z",
            },
          ]),
          { status: 200 }
        );
      },
    });

    assert.equal(callCount, 2);
    assert.equal(repos.length, 1);
    assert.equal(repos[0].name, "personal-archive");
  });

  it("handles malformed JSON, GitHub 403 rate limits, server errors, and timeouts safely", async () => {
    await assert.rejects(
      () =>
        fetchGitHubRepos({
          fetchFn: async () => new Response("<html>Bad Gateway</html>", { status: 200 }),
        }),
      (err: unknown) =>
        err instanceof GitHubUpstreamError && err.status === 502
    );

    await assert.rejects(
      () =>
        fetchGitHubRepos({
          fetchFn: async () =>
            new Response(JSON.stringify({ message: "API rate limit exceeded" }), {
              status: 403,
              headers: { "x-ratelimit-remaining": "0" },
            }),
        }),
      (err: unknown) =>
        err instanceof GitHubUpstreamError && err.status === 503
    );

    await assert.rejects(
      () =>
        fetchGitHubRepos({
          fetchFn: async () => new Response("Upstream error", { status: 500 }),
        }),
      (err: unknown) =>
        err instanceof GitHubUpstreamError && err.status === 502
    );

    await assert.rejects(
      () =>
        fetchGitHubRepos({
          fetchFn: async () => {
            const timeoutErr = new Error("Aborted due to timeout");
            timeoutErr.name = "TimeoutError";
            throw timeoutErr;
          },
        }),
      (err: unknown) =>
        err instanceof GitHubUpstreamError && err.status === 504
    );
  });

  it("GET /api/github never returns HTTP 200 when upstream fetch fails and sets no-store", async () => {
    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () =>
      new Response("Internal upstream failure detail", {
        status: 500,
      })) as typeof fetch;

    try {
      const res = await GET();
      assert.equal(res.status, 502);
      assert.equal(res.headers.get("cache-control"), "no-store");
      const body = (await res.json()) as { repos: unknown[]; error: string };
      assert.deepEqual(body.repos, []);
      assert.equal(body.error.includes("Internal upstream failure detail"), false);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
