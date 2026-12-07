"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";

export function CertificationsSection() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      className="py-12 md:py-24 border-b border-light-border dark:border-dark-border"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4 pb-4 md:pb-6 border-b border-light-border dark:border-dark-border mb-6 md:mb-8">
          <div>
            <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1 md:mb-2">
              05 / CREDENTIALS
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-background dark:text-dark-on-background">
              Learning in progress.
            </h2>
          </div>
          <span className="font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
            VERIFIED CERTIFICATIONS ({String(certifications.length).padStart(2, "0")})
          </span>
        </div>

        {/* Editorial Credential Index */}
        <div className="divide-y divide-light-border dark:divide-dark-border border-b border-light-border dark:border-dark-border">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              className="py-3.5 md:py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-2 items-start md:items-center"
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.2, delay: idx * 0.03 }}
            >
              <div className="md:col-span-5 font-title text-title-md text-light-on-background dark:text-dark-on-background">
                {cert.name}
              </div>
              <div className="md:col-span-3 font-body text-body-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {cert.issuer}
              </div>
              <div className="md:col-span-2 font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                {cert.date} · {cert.achievement}
              </div>
              <div className="md:col-span-2 md:text-right pt-1 md:pt-0">
                {cert.link ? (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 min-h-[36px] md:min-h-0 font-label text-label-mono-sm uppercase text-cobalt dark:text-dark-secondary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-sm"
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    Verified
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
