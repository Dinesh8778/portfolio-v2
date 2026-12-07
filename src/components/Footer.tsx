"use client";

import { portfolioData } from "@/lib/portfolio-data";

export function Footer() {
  const { profile } = portfolioData;
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#certifications", label: "Certifications" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <footer className="py-8 md:py-12">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 md:pb-8 border-b border-light-border dark:border-dark-border">
          <div className="flex flex-col gap-2">
            <span className="font-display text-headline-lg-mobile md:text-display-lg text-light-on-background dark:text-dark-on-background">
              {profile.shortName}
            </span>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
              Designed and built with intention.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 font-label text-label-mono uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
          <span>
            © {currentYear} {profile.name}
          </span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-150"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-150"
            >
              LinkedIn
            </a>
            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-150"
            >
              Instagram
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-light-on-background dark:hover:text-dark-on-background transition-colors duration-150"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
