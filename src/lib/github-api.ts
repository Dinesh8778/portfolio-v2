export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string;
  url: string;
  language: string;
  stars: number;
  updated: string;
}

export class GitHubUpstreamError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "GitHubUpstreamError";
    this.status = status;
  }
}

const GITHUB_REPOS_URL =
  "https://api.github.com/users/Dinesh8778/repos?sort=updated&per_page=6";

function isValidGitHubUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && parsed.hostname === "github.com";
  } catch {
    return false;
  }
}

/**
 * Validates and normalizes raw GitHub REST API repository objects without unsafe casts.
 */
export function parseAndValidateGitHubRepos(data: unknown): GitHubRepoItem[] {
  if (!Array.isArray(data)) {
    throw new GitHubUpstreamError("Unexpected response format from GitHub.", 502);
  }

  const validated: GitHubRepoItem[] = [];

  for (const item of data) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const record = item as Record<string, unknown>;

    if (
      typeof record.id !== "number" ||
      !Number.isFinite(record.id) ||
      typeof record.name !== "string" ||
      record.name.trim().length === 0 ||
      !isValidGitHubUrl(record.html_url) ||
      typeof record.stargazers_count !== "number" ||
      !Number.isFinite(record.stargazers_count)
    ) {
      continue;
    }

    validated.push({
      id: record.id,
      name: record.name,
      description:
        typeof record.description === "string" && record.description.trim()
          ? record.description
          : "No description provided.",
      url: record.html_url,
      language:
        typeof record.language === "string" && record.language.trim()
          ? record.language
          : "Code",
      stars: Math.max(0, Math.floor(record.stargazers_count)),
      updated:
        typeof record.updated_at === "string" ? record.updated_at : "",
    });
  }

  return validated.sort((a, b) => b.stars - a.stars);
}

/**
 * Fetches public GitHub repositories with timeout protection and invalid-token fallback.
 */
export async function fetchGitHubRepos(options?: {
  token?: string;
  fetchFn?: typeof fetch;
}): Promise<GitHubRepoItem[]> {
  const fetchFn = options?.fetchFn ?? fetch;
  const trimmedToken = options?.token?.trim();

  const buildHeaders = (withToken: boolean): Record<string, string> => {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github.v3+json",
      "User-Agent": "dinesh-portfolio-v2",
    };
    if (withToken && trimmedToken) {
      headers.Authorization = `Bearer ${trimmedToken}`;
    }
    return headers;
  };

  const requestInit = (withToken: boolean): RequestInit => ({
    headers: buildHeaders(withToken),
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 3600 },
  });

  try {
    let res = await fetchFn(GITHUB_REPOS_URL, requestInit(Boolean(trimmedToken)));

    // If a configured GITHUB_TOKEN is invalid or expired, retry unauthenticated once.
    if (trimmedToken && (res.status === 401 || res.status === 403)) {
      console.warn(
        `GitHub API rejected configured token (${res.status}); retrying unauthenticated.`
      );
      res = await fetchFn(GITHUB_REPOS_URL, requestInit(false));
    }

    if (!res.ok) {
      const isRateLimited =
        res.status === 429 ||
        (res.status === 403 && res.headers.get("x-ratelimit-remaining") === "0");
      throw new GitHubUpstreamError(
        `GitHub upstream returned ${res.status}`,
        isRateLimited ? 503 : 502
      );
    }

    const payload: unknown = await res.json();
    return parseAndValidateGitHubRepos(payload);
  } catch (err) {
    if (err instanceof GitHubUpstreamError) {
      throw err;
    }
    if (
      err instanceof Error &&
      (err.name === "TimeoutError" || err.name === "AbortError")
    ) {
      throw new GitHubUpstreamError("GitHub upstream request timed out.", 504);
    }
    throw new GitHubUpstreamError("Failed to fetch repositories.", 502);
  }
}
