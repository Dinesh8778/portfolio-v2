"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="py-12 md:py-24 border-b border-light-border dark:border-dark-border"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4 pb-4 md:pb-6 border-b border-light-border dark:border-dark-border mb-6 md:mb-8">
          <div>
            <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1 md:mb-2">
              03 / EXPERIENCE
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-background dark:text-dark-on-background">
              Where I&apos;ve built.
            </h2>
          </div>
          <span className="hidden md:inline font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            PROFESSIONAL TIMELINE
          </span>
        </div>

        {/* Timeline Entries */}
        <div className="flex flex-col gap-8">
          {experience.map((exp) => (
            <motion.div
              key={exp.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
            >
              {/* Date & Location Column */}
              <div className="lg:col-span-4 flex flex-col gap-1 border-l-2 border-acid-lime pl-4">
                <span className="font-label text-label-mono uppercase text-light-on-background dark:text-dark-on-background tabular-nums">
                  {exp.duration}
                </span>
                <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {exp.location}
                </span>
              </div>

              {/* Role & Project Details */}
              <div className="lg:col-span-8 flex flex-col gap-6 border border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface p-5 md:p-8 rounded-sm">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-light-border dark:border-dark-border">
                  <div>
                    <h3 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                      {exp.company}
                    </h3>
                    <p className="font-title text-title-md text-cobalt dark:text-dark-secondary mt-1">
                      {exp.jobTitle}
                    </p>
                  </div>
                  <span className="font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted self-start">
                    {exp.indexLabel}
                  </span>
                </div>

                <p className="font-body text-body-md md:text-body-lg text-light-on-background dark:text-dark-on-background text-pretty max-w-prose">
                  {exp.description}
                </p>

                <ul className="flex flex-col gap-2">
                  {exp.achievements.map((ach) => (
                    <li
                      key={ach}
                      className="flex items-start gap-2 font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted"
                    >
                      <Check
                        size={16}
                        strokeWidth={2}
                        className="text-light-on-background dark:text-dark-on-background shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface dark:bg-dark-surface-elevated text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border font-label text-label-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
