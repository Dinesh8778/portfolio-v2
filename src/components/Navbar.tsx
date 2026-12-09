"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { portfolioData } from "@/lib/portfolio-data";

const navLinks = [
  { href: "#home", label: "Home", index: "00" },
  { href: "#about", label: "About", index: "01" },
  { href: "#skills", label: "Skills", index: "02" },
  { href: "#experience", label: "Experience", index: "03" },
  { href: "#projects", label: "Projects", index: "04" },
  { href: "#certifications", label: "Certifications", index: "05" },
  { href: "#contact", label: "Contact", index: "06" },
];

export function Navbar() {
  const { profile } = portfolioData;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = navLinks.map((link) => link.href.substring(1));
      let currentSection = "home";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        id="site-header"
        className={`sticky top-0 z-50 w-full transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] border-b ${
          scrolled || isOpen
            ? "bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border"
            : "bg-light-background dark:bg-dark-background border-light-border dark:border-dark-border lg:bg-light-background/0 lg:dark:bg-dark-background/0 lg:border-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-2 min-h-[44px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt shrink-0"
          >
            {/* Mobile DK badge */}
            <span className="w-7 h-7 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border inline-flex lg:hidden items-center justify-center font-headline text-body-sm text-light-on-background dark:text-dark-on-background">
              {profile.monogram}
            </span>
            {/* Desktop acid-lime square marker */}
            <span
              className="hidden lg:inline-block w-2.5 h-2.5 rounded-none bg-acid-lime border border-light-primary dark:border-dark-primary"
              aria-hidden="true"
            />
            <span className="font-headline text-title-md tracking-tight text-light-on-background dark:text-dark-on-background">
              {profile.shortName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 font-label text-label-mono uppercase transition-colors duration-150 ${
                    isActive
                      ? "text-light-on-background dark:text-dark-on-background"
                      : "text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-background dark:hover:text-dark-on-background"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`block h-0.5 w-full bg-acid-lime mt-0.5 transition-opacity duration-150 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Header Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1 px-4 py-2 rounded-sm bg-transparent text-light-on-background dark:text-dark-on-background border border-light-border dark:border-dark-border font-label text-label-mono uppercase transition-colors duration-150 hover:border-light-primary dark:hover:border-dark-primary hover:bg-light-surface dark:hover:bg-dark-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              <span>Resume</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <ThemeToggle />

            {/* Mobile Menu Button (44x44) */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-drawer"
              className={`lg:hidden w-11 h-11 rounded-sm border inline-flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                isOpen
                  ? "border-light-primary dark:border-acid-lime bg-acid-lime text-light-on-accent dark:text-dark-on-accent"
                  : "border-light-border dark:border-dark-border bg-transparent text-light-on-background dark:text-dark-on-background hover:bg-light-surface dark:hover:bg-dark-surface"
              }`}
            >
              {isOpen ? (
                <X size={20} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-16 bottom-0 z-40 lg:hidden bg-light-background dark:bg-dark-background px-4 py-6 flex flex-col justify-between gap-8 overflow-y-auto border-t border-light-border dark:border-dark-border"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-light-border dark:divide-dark-border border-b border-light-border dark:border-dark-border"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="min-h-[56px] flex items-center justify-between py-2 group"
                >
                  <span
                    className={`font-headline text-headline-md transition-colors ${
                      isActive
                        ? "text-cobalt dark:text-acid-lime"
                        : "text-light-on-background dark:text-dark-on-background group-hover:text-cobalt dark:group-hover:text-acid-lime"
                    }`}
                  >
                    {link.label}
                  </span>
                  <span
                    className={`font-label text-label-mono uppercase ${
                      isActive
                        ? "text-cobalt dark:text-acid-lime"
                        : "text-light-on-surface-muted dark:text-dark-on-surface-muted"
                    }`}
                  >
                    {isActive ? `${link.index} // ACTIVE` : link.index}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Bottom Drawer Actions */}
          <div className="flex flex-col gap-4 pt-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-6 py-2 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent border border-light-primary dark:border-acid-lime font-body text-label-lg transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary"
            >
              <span>View Resume</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>

            <div className="flex items-center justify-between pt-2 border-t border-light-border dark:border-dark-border font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center hover:text-light-on-background dark:hover:text-dark-on-background"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center hover:text-light-on-background dark:hover:text-dark-on-background"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="min-h-[44px] inline-flex items-center hover:text-light-on-background dark:hover:text-dark-on-background"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
