"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FolderGit2, Loader2, Star } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  url: string;
  language: string;
  stars: number;
  updated?: string;
}

const fallbackRepos: GitHubRepo[] = [
  {
    id: 1,
    name: "personal-archive",
    description:
      "Self-hosted cloud file manager using Backblaze B2, Next.js, AWS SDK v3, and signed URLs.",
    url: "https://github.com/Dinesh8778/personal-archive",
    language: "JavaScript",
    stars: 0,
  },
  {
    id: 2,
    name: "budget-tracker",
    description:
      "Personal finance manager built with Python, Django, SQLite, and transaction categorization.",
    url: "https://github.com/Dinesh8778/budget-tracker",
    language: "Python",
    stars: 0,
  },
  {
    id: 3,
    name: "expense-tracker-AI",
    description:
      "MERN stack financial planning, EMI amortization sliders, and AI reasoning workspace.",
    url: "https://github.com/Dinesh8778/expense-tracker-AI",
    language: "JavaScript",
    stars: 0,
  },
  {
    id: 4,
    name: "academiQ",
    description:
      "Student academic records, attendance anomaly detection, and ML performance insights.",
    url: "https://github.com/Dinesh8778/academiQ",
    language: "Python",
    stars: 0,
  },
  {
    id: 5,
    name: "texttospeech",
    description:
      "Desktop text-to-speech converter built with Python and Tkinter.",
    url: "https://github.com/Dinesh8778/texttospeech",
    language: "Python",
    stars: 0,
  },
];

export function GitHubActivitySection() {
  const { profile } = portfolioData;
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [usingFallback, setUsingFallback] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    async function fetchRepos() {
      try {
        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("Failed to fetch repositories");
        const data = await res.json();
        if (active && Array.isArray(data.repos) && data.repos.length > 0) {
          setRepos(data.repos.slice(0, 6));
        } else if (active) {
          setRepos(fallbackRepos);
          setUsingFallback(true);
        }
      } catch {
        if (active) {
          setRepos(fallbackRepos);
          setUsingFallback(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="py-10 md:py-12 border-b border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4 pb-4 border-b border-light-border dark:border-dark-border mb-4 md:mb-6">
          <div>
            <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1">
              OPEN SOURCE &amp; REPOSITORIES
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-background dark:text-dark-on-background">
              From my GitHub.
            </h2>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-label text-label-mono uppercase text-cobalt dark:text-dark-secondary hover:underline self-start md:self-auto"
          >
            <span>View Profile</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        {loading ? (
          <div className="py-10 flex items-center justify-center gap-2 font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            <span>Syncing repositories...</span>
          </div>
        ) : (
          <>
            <div className="divide-y divide-light-border dark:divide-dark-border border-b border-light-border dark:border-dark-border">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-3.5 md:py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center transition-colors duration-150 hover:bg-light-surface-elevated dark:hover:bg-dark-surface-elevated px-2 -mx-2 rounded-sm"
                >
                  <div className="md:col-span-4 flex items-center gap-2 min-w-0">
                    <FolderGit2
                      size={16}
                      strokeWidth={1.75}
                      className="text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-mono text-light-on-background dark:text-dark-on-background group-hover:text-cobalt dark:group-hover:text-dark-secondary truncate">
                      {repo.name}
                    </span>
                  </div>
                  <p className="md:col-span-5 font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-2 md:line-clamp-1">
                    {repo.description}
                  </p>
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <span>{repo.language || "Code"}</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Star size={13} strokeWidth={1.75} aria-hidden="true" />
                      <span>{repo.stars > 0 ? repo.stars : "Public"}</span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      className="text-light-on-background dark:text-dark-on-background"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
            {usingFallback && (
              <p className="mt-3 font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                SHOWING ARCHIVED REPOSITORY INDEX · LIVE SYNC UNAVAILABLE
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
