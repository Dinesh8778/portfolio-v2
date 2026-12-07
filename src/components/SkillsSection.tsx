"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Bug,
  CheckSquare,
  Code2,
  Database,
  FileCode2,
  Globe,
  Network,
  Server,
  Terminal,
} from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { Skill } from "@/types";

function renderSkillIcon(
  iconName?: string,
  customIconSrc?: string,
  name?: string,
  invertOnDark?: boolean
) {
  if (customIconSrc) {
    return (
      <Image
        src={customIconSrc}
        alt={name ? `${name} logo` : ""}
        width={15}
        height={15}
        className={`w-[15px] h-[15px] object-contain shrink-0 ${
          invertOnDark ? "dark:invert" : ""
        }`}
      />
    );
  }

  const props = {
    size: 15,
    strokeWidth: 1.75,
    className: "text-cobalt dark:text-dark-secondary shrink-0",
    "aria-hidden": true as const,
  };

  switch (iconName) {
    case "terminal":
      return <Terminal {...props} />;
    case "code":
      return <Code2 {...props} />;
    case "javascript":
      return <FileCode2 {...props} />;
    case "html":
      return <Globe {...props} />;
    case "css":
      return <FileCode2 {...props} />;
    case "dns":
      return <Server {...props} />;
    case "bug_report":
      return <Bug {...props} />;
    case "fact_check":
      return <CheckSquare {...props} />;
    case "hub":
      return <Network {...props} />;
    case "database":
      return <Database {...props} />;
    default:
      return null;
  }
}

export function SkillsSection() {
  const { skills } = portfolioData;

  const categories: { label: string; items: Skill[] }[] = [
    { label: "01 — LANGUAGES", items: skills.languages },
    { label: "02 — FRONTEND", items: skills.frontend },
    { label: "03 — BACKEND & DATABASES", items: skills.backend },
    { label: "04 — DEVELOPMENT TOOLS", items: skills.tools },
  ];

  return (
    <section
      id="skills"
      className="py-12 md:py-24 border-b border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4 pb-4 md:pb-6 border-b border-light-border dark:border-dark-border mb-6 md:mb-8">
          <div>
            <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1 md:mb-2">
              02 / TOOLKIT
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-light-on-background dark:text-dark-on-background">
              Tools of the trade.
            </h2>
          </div>
          <span className="hidden md:inline font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            TECHNICAL CAPABILITY INDEX
          </span>
        </div>

        {/* Editorial Index Rows */}
        <div className="divide-y divide-light-border dark:divide-dark-border border-b border-light-border dark:border-dark-border">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.label}
              className="py-4 md:py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
            >
              <div className="md:col-span-4">
                <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted md:text-light-on-background dark:text-dark-on-surface-muted md:dark:text-dark-on-background">
                  {cat.label}
                </span>
              </div>
              <div className="md:col-span-8 flex flex-wrap items-center gap-1.5 md:gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 md:px-4 md:py-2 rounded-sm bg-light-surface-elevated dark:bg-dark-surface-elevated border border-light-border dark:border-dark-border font-body text-body-sm md:text-body-md text-light-on-background dark:text-dark-on-background transition-colors duration-150 hover:border-light-primary dark:hover:border-dark-primary"
                  >
                    {renderSkillIcon(
                      skill.icon,
                      skill.customIconSrc,
                      skill.name,
                      skill.invertOnDark
                    )}
                    <span>{skill.name}</span>
                    {skill.learning && (
                      <span className="px-1.5 py-0.5 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent font-label text-label-mono-sm uppercase">
                        Learning
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
