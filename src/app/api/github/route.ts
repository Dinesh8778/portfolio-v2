import { NextResponse } from "next/server";

interface GitHubApiRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

export async function GET() {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
    };

    if (process.env.GITHUB_TOKEN) {
      headers["Authorization"] = `token ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      "https://api.github.com/users/Dinesh8778/repos?sort=updated&per_page=6",
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub API returned state ${res.status}`);
    }

    const data: unknown = await res.json();

    const sortedData = Array.isArray(data)
      ? ([...data] as GitHubApiRepo[]).sort(
          (a, b) => b.stargazers_count - a.stargazers_count
        )
      : [];

    const repos = sortedData.map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || "No description provided.",
      url: repo.html_url,
      language: repo.language || "TypeScript",
      stars: repo.stargazers_count,
      updated: repo.updated_at,
    }));

    return NextResponse.json({ repos });
  } catch (error: unknown) {
    console.error("Error fetching github repos:", error);
    return NextResponse.json({
      repos: [],
      error:
        error instanceof Error ? error.message : "Failed to fetch repositories",
    });
  }
}
