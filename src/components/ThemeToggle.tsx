"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <>
        <div
          className="hidden lg:inline-flex w-10 h-10 rounded-sm border border-light-border dark:border-dark-border bg-transparent"
          aria-hidden="true"
        />
        <div
          className="inline-flex lg:hidden w-[86px] h-[44px] rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface"
          aria-hidden="true"
        />
      </>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <>
      {/* Desktop single icon button */}
      <button
        type="button"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-sm bg-transparent text-light-on-background dark:text-dark-on-background border border-light-border dark:border-dark-border transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-light-surface dark:hover:bg-dark-surface hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt cursor-pointer"
      >
        {isDark ? (
          <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>

      {/* Mobile segmented Sun / Moon toggle */}
      <div
        className="inline-flex lg:hidden items-center border border-light-border dark:border-dark-border rounded-sm p-0.5 bg-light-surface dark:bg-dark-surface"
        role="group"
        aria-label="Theme switcher"
      >
        <button
          type="button"
          onClick={() => setTheme("light")}
          aria-label={isDark ? "Switch to light mode" : "Light mode active"}
          aria-pressed={!isDark}
          className={`w-10 h-10 rounded-sm inline-flex items-center justify-center transition-colors duration-150 cursor-pointer ${
            !isDark
              ? "bg-acid-lime text-light-on-accent"
              : "bg-transparent text-dark-on-surface-muted hover:text-dark-on-background"
          }`}
        >
          <Sun size={16} strokeWidth={2} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setTheme("dark")}
          aria-label={isDark ? "Dark mode active" : "Switch to dark mode"}
          aria-pressed={isDark}
          className={`w-10 h-10 rounded-sm inline-flex items-center justify-center transition-colors duration-150 cursor-pointer ${
            isDark
              ? "bg-acid-lime text-dark-on-accent"
              : "bg-transparent text-light-on-surface-muted hover:text-light-on-background"
          }`}
        >
          <Moon size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
