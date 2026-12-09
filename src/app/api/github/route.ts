import { NextResponse } from "next/server";
import { fetchGitHubRepos, GitHubUpstreamError } from "@/lib/github-api";

export async function GET() {
  try {
    const repos = await fetchGitHubRepos({
      token: process.env.GITHUB_TOKEN,
    });

    return NextResponse.json(
      { repos },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (err) {
    const status = err instanceof GitHubUpstreamError ? err.status : 502;
    console.error("GitHub API route error:", err);
    return NextResponse.json(
      {
        repos: [],
        error: "Unable to load live GitHub repositories right now.",
      },
      {
        status,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
