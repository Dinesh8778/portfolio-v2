"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Filter,
  GraduationCap,
  LineChart,
  Search,
  Wallet,
  X,
} from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { Project } from "@/types";
import { PersonalArchivePreview } from "./PersonalArchivePreview";

function renderArchitecturePanel(project: Project) {
  const meta = project.previewMeta;
  if (!meta) return null;

  const isInDev = project.status === "in-development";

  const Icon =
    project.previewType === "budget-tracker"
      ? Wallet
      : project.previewType === "finintel-ai"
      ? LineChart
      : GraduationCap;

  const iconColorClass =
    project.previewType === "finintel-ai"
      ? "text-cobalt dark:text-dark-secondary"
      : "text-light-on-surface-muted dark:text-dark-on-surface-muted";

  return (
    <div
      className={`border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-5 md:p-6 flex flex-col justify-between rounded-sm editorial-grid-bg h-full ${
        project.id === "proj-2" ? "min-h-[280px]" : "min-h-[300px] lg:min-h-[320px]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {meta.moduleLabel}
        </span>
        {isInDev ? (
          <span className="px-2 py-0.5 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent border border-light-primary font-label text-label-mono-sm uppercase shrink-0">
            In Development
          </span>
        ) : (
          <span className="px-2 py-0.5 rounded-sm bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-mono-sm uppercase text-light-on-background dark:text-dark-on-background shrink-0">
            Completed
          </span>
        )}
      </div>

      <div className="my-auto py-8 flex flex-col items-center justify-center text-center gap-2">
        <Icon size={36} strokeWidth={1.5} className={iconColorClass} aria-hidden="true" />
        <span className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
          {meta.architectureTitle}
        </span>
        <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {meta.architectureSubtitle}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-border dark:border-dark-border font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
        <span>{meta.footerLeft}</span>
        <span>{meta.footerRight}</span>
      </div>
    </div>
  );
}

function ProjectActionButtons({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 pt-2">
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-mono uppercase transition-colors duration-150 hover:bg-acid-lime hover:text-light-on-accent dark:hover:bg-acid-lime dark:hover:text-dark-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
      >
        <span>GitHub</span>
        <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
      </a>
      {project.liveDemo && (
        <a
          href={project.liveDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-sm bg-transparent text-light-on-background dark:text-dark-on-background border border-light-border dark:border-dark-border font-label text-label-mono uppercase transition-colors duration-150 hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface dark:hover:bg-dark-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
        >
          <span>Live Demo</span>
          <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [selectedTech, setSelectedTech] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const allTechnologies = useMemo(() => {
    const allowed = new Set([
      "Next.js",
      "React",
      "Python",
      "Django",
      "Backblaze B2",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "SQLite",
      "AI",
      "Tkinter",
    ]);
    const list = new Set<string>();
    projects.forEach((proj) => {
      proj.technologies.forEach((tech) => {
        if (allowed.has(tech)) {
          list.add(tech);
        }
      });
    });
    return ["All", ...Array.from(list)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesTech =
        selectedTech === "All" || project.technologies.includes(selectedTech);
      const matchesQuery =
        !query ||
        project.name.toLowerCase().includes(query) ||
        (project.subtitle && project.subtitle.toLowerCase().includes(query)) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) =>
          tech.toLowerCase().includes(query)
        );
      return matchesTech && matchesQuery;
    });
  }, [projects, selectedTech, searchQuery]);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const compactProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-12 md:py-24 border-b border-light-border dark:border-dark-border"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4 pb-4 md:pb-6 border-b border-light-border dark:border-dark-border mb-6 md:mb-8">
          <div>
            <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1 md:mb-2">
              04 / SELECTED WORK
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-background dark:text-dark-on-background">
              Things I&apos;ve built.
            </h2>
          </div>
          <span className="font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            CURATED ENGINEERING ARCHIVE
          </span>
        </div>

        {/* Search & Technology Filter Bar */}
        <div className="flex flex-col gap-3 mb-8 md:mb-12 pb-6 border-b border-light-border dark:border-dark-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex items-center w-full sm:max-w-sm">
              <Search
                size={15}
                strokeWidth={1.75}
                className="text-light-on-surface-muted dark:text-dark-on-surface-muted absolute left-3 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or stack..."
                aria-label="Search projects"
                className="min-h-[40px] w-full pl-9 pr-8 py-1.5 rounded-sm bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border text-light-on-background dark:text-dark-on-background placeholder:text-light-on-surface-muted dark:placeholder:text-dark-on-surface-muted font-body text-body-sm focus:border-cobalt dark:focus:border-dark-secondary focus:ring-1 focus:ring-cobalt dark:focus:ring-dark-secondary focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-background dark:hover:text-dark-on-background cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
              SHOWING {String(filteredProjects.length).padStart(2, "0")} OF{" "}
              {String(projects.length).padStart(2, "0")} PROJECTS
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
            <span className="inline-flex items-center gap-1 font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0 pr-1">
              <Filter size={12} aria-hidden="true" />
              <span>Filter:</span>
            </span>
            {allTechnologies.map((tech) => {
              const active = selectedTech === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  onClick={() => setSelectedTech(tech)}
                  className={`px-2.5 py-1 rounded-sm font-label text-label-mono-sm uppercase border transition-colors duration-150 shrink-0 cursor-pointer ${
                    active
                      ? "bg-acid-lime text-light-on-accent dark:text-dark-on-accent border-light-primary dark:border-acid-lime"
                      : "bg-light-surface dark:bg-dark-surface text-light-on-surface-muted dark:text-dark-on-surface-muted border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary hover:text-light-on-background dark:hover:text-dark-on-background"
                  }`}
                >
                  {tech}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-8 rounded-sm text-center flex flex-col items-center gap-3">
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
              No projects match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTech("All");
              }}
              className="px-4 py-2 rounded-sm bg-acid-lime text-light-on-accent border border-light-primary font-label text-label-mono uppercase cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-10 lg:gap-12">
            {/* Featured Projects */}
            {featuredProjects.map((project) => {
              const isPersonalArchive = project.id === "personal-archive";
              const isReversed = project.id === "finintel-ai";
              const isSixSixSplit = project.id === "proj-2";

              const visualColSpan = isSixSixSplit ? "lg:col-span-6" : "lg:col-span-7";
              const detailColSpan = isSixSixSplit ? "lg:col-span-6" : "lg:col-span-5";

              return (
                <motion.article
                  key={project.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch border-b border-light-border dark:border-dark-border pb-10 lg:pb-12"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
                >
                  {/* Visual Preview Column */}
                  <div
                    className={`${visualColSpan} ${
                      isReversed ? "order-1 lg:order-2" : ""
                    }`}
                  >
                    {isPersonalArchive ? (
                      <PersonalArchivePreview />
                    ) : (
                      renderArchitecturePanel(project)
                    )}
                  </div>

                  {/* Project Details Column */}
                  <div
                    className={`${detailColSpan} ${
                      isReversed ? "order-2 lg:order-1" : ""
                    } flex flex-col justify-between gap-5`}
                  >
                    <div className="flex flex-col gap-3 md:gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label text-label-mono uppercase text-cobalt dark:text-dark-secondary">
                          {project.categoryLabel}
                        </span>
                        {project.status === "in-development" ? (
                          <span className="px-2 py-0.5 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent border border-light-primary font-label text-label-mono-sm uppercase">
                            In Development
                          </span>
                        ) : (
                          <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                            {project.tagLine}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-background dark:text-dark-on-background">
                          {project.name}
                        </h3>
                        {project.subtitle && (
                          <p className="font-title text-title-md text-light-on-background dark:text-dark-on-background mt-1">
                            {project.subtitle}
                          </p>
                        )}
                      </div>

                      <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                        {project.description}
                      </p>

                      {project.features && project.features.length > 0 && (
                        <ul className="flex flex-col gap-1 pt-3 border-t border-light-border dark:border-dark-border font-body text-body-sm text-light-on-background dark:text-dark-on-background">
                          {project.features.map((feat) => (
                            <li key={feat}>· {feat}</li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-label text-label-mono-sm text-light-on-background dark:text-dark-on-background"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ProjectActionButtons project={project} />
                  </div>
                </motion.article>
              );
            })}

            {/* Additional Projects (05 & 06) — Compact Editorial Index */}
            {compactProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {compactProjects.map((project) => (
                  <motion.article
                    key={project.id}
                    className="border border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface p-5 md:p-6 rounded-sm flex flex-col justify-between gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                          {project.categoryLabel}
                        </span>
                        <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                          {project.tagLine}
                        </span>
                      </div>
                      <h3 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                        {project.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-border dark:border-dark-border">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded-sm bg-light-surface dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-label text-label-mono-sm text-light-on-background dark:text-dark-on-background"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-label text-label-mono-sm uppercase text-cobalt dark:text-dark-secondary hover:underline shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
