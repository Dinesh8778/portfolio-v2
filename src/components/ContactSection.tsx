"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/lib/portfolio-data";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const { profile } = portfolioData;

  return (
    <section
      id="contact"
      className="py-12 md:py-24 border-b border-light-border dark:border-dark-border"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        <span className="block font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-2 md:mb-4">
          06 / CONTACT
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: CTA & Direct Channels */}
          <motion.div
            className="lg:col-span-6 flex flex-col gap-6 lg:gap-8"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          >
            <div className="flex flex-col gap-3 md:gap-4">
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-background dark:text-dark-on-background text-balance">
                Have something in mind?
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-prose text-pretty">
                Open to software engineering internships, backend or full-stack collaborations, and building practical products.
              </p>
            </div>

            <div className="divide-y divide-light-border dark:divide-dark-border border-t border-b border-light-border dark:border-dark-border">
              <a
                href={`mailto:${profile.email}`}
                className="min-h-[44px] py-3 md:py-4 flex items-center justify-between gap-4 group"
              >
                <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                  EMAIL
                </span>
                <span className="font-body text-body-sm md:text-body-md text-light-on-background dark:text-dark-on-background group-hover:text-cobalt dark:group-hover:text-dark-secondary truncate">
                  {profile.email}
                </span>
              </a>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] py-3 md:py-4 flex items-center justify-between gap-4 group"
              >
                <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                  WHATSAPP
                </span>
                <span className="inline-flex items-center gap-1 font-body text-body-sm md:text-body-md text-light-on-background dark:text-dark-on-background group-hover:text-cobalt dark:group-hover:text-dark-secondary">
                  <span>{profile.phone}</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] py-3 md:py-4 flex items-center justify-between gap-4 group"
              >
                <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                  LINKEDIN
                </span>
                <span className="inline-flex items-center gap-1 font-body text-body-sm md:text-body-md text-light-on-background dark:text-dark-on-background group-hover:text-cobalt dark:group-hover:text-dark-secondary truncate">
                  <span className="truncate">linkedin.com/in/dinesh-kumar-s-it</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                </span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] py-3 md:py-4 flex items-center justify-between gap-4 group"
              >
                <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                  GITHUB
                </span>
                <span className="inline-flex items-center gap-1 font-body text-body-sm md:text-body-md text-light-on-background dark:text-dark-on-background group-hover:text-cobalt dark:group-hover:text-dark-secondary">
                  <span>github.com/Dinesh8778</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </a>

              <a
                href="https://maps.google.com/?q=Tirunelveli,TamilNadu,India"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] py-3 md:py-4 flex items-center justify-between gap-4 group"
              >
                <span className="font-label text-label-mono-sm md:text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                  LOCATION
                </span>
                <span className="font-body text-body-sm md:text-body-md text-light-on-background dark:text-dark-on-background group-hover:text-cobalt dark:group-hover:text-dark-secondary text-right">
                  {profile.location} ({profile.zipCode})
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: Integrated Contact Form */}
          <motion.div
            className="lg:col-span-6 border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-4 md:p-8 rounded-sm"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: 0.05, ease: [0.2, 0, 0, 1] }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
