"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { portfolioData } from "@/lib/portfolio-data";

export function AboutSection() {
  const { profile, about, education } = portfolioData;

  return (
    <section
      id="about"
      className="py-12 md:py-24 border-b border-light-border dark:border-dark-border"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4 pb-4 md:pb-6 border-b border-light-border dark:border-dark-border mb-6 md:mb-8">
          <div>
            <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1 md:mb-2">
              01 / ABOUT
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-background dark:text-dark-on-background">
              Beyond the code.
            </h2>
          </div>
          <span className="hidden md:inline font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            PROFILE &amp; EDUCATION
          </span>
        </div>

        {/* Asymmetric Two-Column Layout (5 / 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Side: Monogram Frame + Metadata + Quote */}
          <motion.div
            className="lg:col-span-5 flex flex-col gap-4 lg:gap-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          >
            <div className="border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-4 md:p-6 rounded-sm flex flex-col gap-4">
              {/* Portrait Frame */}
              <div className="relative aspect-[16/9] md:aspect-[4/3] overflow-hidden border border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface-elevated">
                <Image
                  src="/photo.png"
                  alt="Portrait of Dinesh Kumar"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-top"
                />
              </div>

              {/* Personal Metadata */}
              <dl className="pt-4 border-t border-light-border dark:border-dark-border grid grid-cols-2 gap-4">
                <div>
                  <dt className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    LOCATION
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-background dark:text-dark-on-background mt-1">
                    {profile.location}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    FOCUS
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-background dark:text-dark-on-background mt-1">
                    {about.focus}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    DEGREE
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-background dark:text-dark-on-background mt-1">
                    {education.degree} {education.field}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    WHATSAPP
                  </dt>
                  <dd className="font-body text-body-sm text-light-on-background dark:text-dark-on-background mt-1">
                    <a
                      href={profile.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cobalt dark:hover:text-dark-secondary transition-colors"
                    >
                      {profile.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Short Quotation */}
            <blockquote className="pl-3 md:pl-4 border-l-2 border-acid-lime">
              <p className="font-body text-body-md md:text-body-lg text-light-on-background dark:text-dark-on-background text-pretty">
                “{about.quote}”
              </p>
            </blockquote>
          </motion.div>

          {/* Right Side: Bio, Education, Core Principles, Interests */}
          <motion.div
            className="lg:col-span-7 flex flex-col gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: 0.05, ease: [0.2, 0, 0, 1] }}
          >
            <div className="flex flex-col gap-4 max-w-prose">
              <p className="font-body text-body-md md:text-body-lg text-light-on-background dark:text-dark-on-background text-pretty">
                {about.lead}
              </p>
              <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
                {about.bio}
              </p>
            </div>

            {/* Education Block */}
            <div className="border-t border-b border-light-border dark:border-dark-border py-4 md:py-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline">
              <div className="md:col-span-4">
                <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  EDUCATION
                </span>
              </div>
              <div className="md:col-span-8 flex flex-col gap-1">
                <h3 className="font-title text-title-lg text-light-on-background dark:text-dark-on-background">
                  {education.college}
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {education.degree} {education.field}
                </p>
                <span className="font-label text-label-mono uppercase text-cobalt dark:text-dark-secondary">
                  Graduation: {education.graduation}
                </span>
              </div>
            </div>

            {/* Highlights & Interests */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <div>
                <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-3 md:mb-4">
                  CORE PRINCIPLES
                </span>
                <ul className="flex flex-col gap-2">
                  {about.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 font-body text-body-md text-light-on-background dark:text-dark-on-background"
                    >
                      <span
                        className="w-1.5 h-1.5 bg-acid-lime inline-block shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-3 md:mb-4">
                  PERSONAL INTERESTS
                </span>
                <div className="flex flex-wrap gap-2">
                  {about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3 md:px-4 py-1 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border font-body text-body-sm text-light-on-background dark:text-dark-on-background"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
