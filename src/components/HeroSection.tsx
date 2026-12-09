"use client";

import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

export function HeroSection() {
  const { profile } = portfolioData;

  return (
    <section
      id="home"
      className="border-b border-light-border dark:border-dark-border"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8 pt-6 pb-8 lg:pt-12 lg:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left / Main Column (7 cols) */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-between gap-6 lg:gap-8 py-0 lg:py-2"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          >
            <div className="flex flex-col gap-4 lg:gap-6">
              {/* Intro Label */}
              <div className="flex items-center justify-between lg:justify-start gap-2">
                <span className="px-2 py-1 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent font-label text-label-mono uppercase">
                  INDEPENDENT DEVELOPER / 2027
                </span>
                <span className="font-label text-label-mono-sm lg:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  <span className="lg:hidden">VOL. 01</span>
                  <span className="hidden lg:inline">JOURNAL VOL. 01</span>
                </span>
              </div>

              {/* Oversized Editorial Headline */}
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-light-on-background dark:text-dark-on-background text-balance">
                {profile.headline}
              </h1>

              {/* Identity & Role */}
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-2 border-t border-light-border dark:border-dark-border">
                <p className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background">
                  {profile.name}
                </p>
                <span className="font-label text-label-mono uppercase text-cobalt dark:text-dark-secondary">
                  {profile.roleLabel}
                </span>
              </div>

              {/* Short Description */}
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
                {profile.heroSummary}
              </p>
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 sm:gap-4 pt-1">
              <a
                href="#projects"
                className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent border border-light-primary dark:border-acid-lime font-body text-label-lg transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                <span>Explore My Work</span>
                <ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-transparent text-light-on-background dark:text-dark-on-background border border-light-border dark:border-dark-border font-body text-label-lg transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface dark:hover:bg-dark-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                <span>View Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Desktop Art-Directed Monogram Composition (5 cols) */}
          <motion.div
            className="lg:col-span-5 hidden lg:flex flex-col"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.08, ease: [0.2, 0, 0, 1] }}
          >
            <div className="relative flex-1 min-h-[420px] border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface editorial-grid-bg p-6 flex flex-col justify-between overflow-hidden rounded-sm">
              {/* Top Technical Coordinates */}
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  FIG. 00 // IDENTITY
                </span>
                <span className="font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {profile.shortLocation}
                </span>
              </div>

              {/* Central Architectural Monogram & SVG Geometry */}
              <div className="relative my-auto py-8 flex items-center justify-center">
                <svg
                  viewBox="0 0 320 220"
                  className="w-full max-w-[320px] h-auto text-light-on-background dark:text-dark-on-background"
                  aria-label="DK Monogram Technical Diagram"
                >
                  <rect
                    x="16"
                    y="16"
                    width="288"
                    height="188"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <line
                    x1="16"
                    y1="110"
                    x2="304"
                    y2="110"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <line
                    x1="160"
                    y1="16"
                    x2="160"
                    y2="204"
                    stroke="currentColor"
                    strokeOpacity="0.18"
                    strokeDasharray="4 4"
                    strokeWidth="1"
                  />
                  <circle
                    cx="160"
                    cy="110"
                    r="68"
                    fill="none"
                    className="stroke-cobalt dark:stroke-dark-secondary"
                    strokeWidth="1.25"
                    strokeOpacity="0.7"
                  />
                  <rect
                    x="242"
                    y="28"
                    width="14"
                    height="14"
                    fill="#C8F169"
                    stroke="#171918"
                    strokeWidth="1"
                  />
                  <text
                    x="156"
                    y="138"
                    textAnchor="middle"
                    fontFamily="var(--font-space-grotesk), sans-serif"
                    fontWeight="700"
                    fontSize="96"
                    letterSpacing="-6"
                    fill="currentColor"
                  >
                    {profile.monogram}
                  </text>
                </svg>
              </div>

              {/* Bottom Technical Annotations */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-light-border dark:border-dark-border">
                <div>
                  <span className="block font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    PRIMARY STACK
                  </span>
                  <span className="font-label text-label-mono text-light-on-background dark:text-dark-on-background">
                    JAVA · PYTHON · DJANGO
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    GRADUATION
                  </span>
                  <span className="font-label text-label-mono text-light-on-background dark:text-dark-on-background">
                    B.TECH IT / 2027
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Compact Mobile DK Monogram Technical Card */}
          <div className="lg:hidden border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface editorial-grid-bg p-4 rounded-sm flex flex-col gap-4">
            <div className="flex items-center justify-between font-label text-label-mono-sm uppercase text-light-on-background dark:text-dark-on-background">
              <span>FIG. 00 // IDENTITY</span>
              <span>{profile.shortLocation}</span>
            </div>
            <div className="py-4 flex items-center justify-center">
              <div className="w-24 h-24 border border-cobalt dark:border-dark-secondary flex items-center justify-center bg-light-surface-elevated dark:bg-dark-surface-elevated">
                <span className="font-display text-display-lg-mobile text-light-on-background dark:text-dark-on-background">
                  {profile.monogram}
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-light-border dark:border-dark-border font-label text-label-mono-sm uppercase text-light-on-background dark:text-dark-on-background">
              <span>JAVA · PYTHON · DJANGO</span>
              <span>B.TECH IT / 2027</span>
            </div>
          </div>
        </div>

        {/* Bottom Hero Strip */}
        <div className="mt-6 lg:mt-8 pt-4 border-t border-light-border dark:border-dark-border flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-background dark:text-dark-on-background">
            <span>Java</span>
            <span
              className="text-light-on-surface-muted dark:text-dark-on-surface-muted"
              aria-hidden="true"
            >
              /
            </span>
            <span>Python</span>
            <span
              className="text-light-on-surface-muted dark:text-dark-on-surface-muted"
              aria-hidden="true"
            >
              /
            </span>
            <span>Django</span>
            <span
              className="text-light-on-surface-muted dark:text-dark-on-surface-muted"
              aria-hidden="true"
            >
              /
            </span>
            <span>SQL</span>
            <span
              className="text-light-on-surface-muted dark:text-dark-on-surface-muted"
              aria-hidden="true"
            >
              /
            </span>
            <span>Web Development</span>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-6 font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            <span className="inline-flex items-center gap-1">
              <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>{profile.shortLocation}</span>
            </span>
            <a
              href="#about"
              className="inline-flex items-center gap-1 text-light-on-background dark:text-dark-on-background hover:text-cobalt dark:hover:text-dark-secondary transition-colors duration-150"
            >
              <span>Scroll</span>
              <ArrowDown size={13} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
