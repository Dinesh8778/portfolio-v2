"use client";

import { useState } from "react";
import {
  Code2,
  FileText,
  Film,
  Folder,
  Globe,
  Link2,
  Lock,
  Upload,
} from "lucide-react";

type SpaceKey = "public" | "private" | "tokens";

const spaceData: Record<
  SpaceKey,
  {
    breadcrumb: string;
    folders: string[];
    files: {
      name: string;
      action: string;
      highlight?: boolean;
      icon: "doc" | "code" | "video";
    }[];
  }
> = {
  public: {
    breadcrumb: "/ archive / engineering",
    folders: ["docs/", "media/", "builds/"],
    files: [
      {
        name: "architecture-spec.pdf",
        action: "Preview · Link",
        highlight: true,
        icon: "doc",
      },
      {
        name: "b2-signed-url.js",
        action: "Code Preview",
        icon: "code",
      },
      {
        name: "walkthrough.mp4",
        action: "Signed URL",
        icon: "video",
      },
    ],
  },
  private: {
    breadcrumb: "/ vault / private",
    folders: ["backups/", "keys/", "records/"],
    files: [
      {
        name: "b2-bucket-policy.json",
        action: "Code Preview",
        highlight: true,
        icon: "code",
      },
      {
        name: "deployment-notes.pdf",
        action: "Preview · Link",
        icon: "doc",
      },
      {
        name: "session-demo.mp4",
        action: "Signed URL",
        icon: "video",
      },
    ],
  },
  tokens: {
    breadcrumb: "/ share / active-tokens",
    folders: ["7d-links/", "24h-links/", "public/"],
    files: [
      {
        name: "hmac-token-verify.js",
        action: "Code Preview",
        highlight: true,
        icon: "code",
      },
      {
        name: "release-handoff.pdf",
        action: "Expiring 24h",
        icon: "doc",
      },
      {
        name: "preview-capture.mp4",
        action: "Read-Only",
        icon: "video",
      },
    ],
  },
};

export function PersonalArchivePreview() {
  const [activeSpace, setActiveSpace] = useState<SpaceKey>("public");
  const current = spaceData[activeSpace];

  const spaceButtons: {
    key: SpaceKey;
    label: string;
    icon: typeof Globe;
  }[] = [
    { key: "public", label: "Public Files", icon: Globe },
    { key: "private", label: "Private Vault", icon: Lock },
    { key: "tokens", label: "Share Tokens", icon: Link2 },
  ];

  const renderFileIcon = (type: "doc" | "code" | "video") => {
    const props = {
      size: 13,
      strokeWidth: 1.75,
      className:
        "text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0",
      "aria-hidden": true as const,
    };
    if (type === "code") return <Code2 {...props} />;
    if (type === "video") return <Film {...props} />;
    return <FileText {...props} />;
  };

  return (
    <div className="border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-3 md:p-6 flex flex-col justify-between gap-4 rounded-sm h-full">
      {/* Desktop Mockup Top Bar */}
      <div className="hidden sm:flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-light-border dark:border-dark-border">
        <div className="flex items-center gap-2">
          <span className="font-label text-label-mono uppercase text-light-on-background dark:text-dark-on-background">
            PERSONAL ARCHIVE
          </span>
          <span className="px-1.5 py-0.5 rounded-sm bg-acid-lime text-light-on-accent dark:text-dark-on-accent border border-light-primary font-label text-label-mono-sm uppercase">
            B2 + NEXT.JS
          </span>
        </div>
        <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
          PUBLIC &amp; PRIVATE VAULT
        </span>
      </div>

      {/* Miniature Dashboard Interface */}
      <div className="grid grid-cols-1 sm:grid-cols-12 border border-light-border dark:border-dark-border bg-light-surface-elevated dark:bg-dark-surface-elevated rounded-sm overflow-hidden flex-1">
        {/* Desktop Sidebar (4 cols) */}
        <div className="hidden sm:flex sm:col-span-4 border-r border-light-border dark:border-dark-border p-4 flex-col justify-between gap-4 bg-light-background dark:bg-dark-background">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted mb-1">
              SPACES
            </span>
            {spaceButtons.map((btn) => {
              const Icon = btn.icon;
              const isSelected = activeSpace === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setActiveSpace(btn.key)}
                  className={`flex items-center justify-between px-2 py-1.5 rounded-sm font-label text-label-mono-sm text-left transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-acid-lime text-light-on-accent dark:text-dark-on-accent"
                      : "text-light-on-background dark:text-dark-on-background hover:bg-light-surface dark:hover:bg-dark-surface"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Icon
                      size={13}
                      strokeWidth={1.75}
                      className={
                        isSelected
                          ? "text-light-on-accent dark:text-dark-on-accent"
                          : btn.key === "private"
                          ? "text-cobalt dark:text-dark-secondary"
                          : "text-light-on-surface-muted dark:text-dark-on-surface-muted"
                      }
                      aria-hidden="true"
                    />
                    <span>{btn.label}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Storage Breakdown Indicator */}
          <div className="pt-3 border-t border-light-border dark:border-dark-border flex flex-col gap-1.5">
            <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              FILE-TYPE BREAKDOWN
            </span>
            <div className="w-full h-2 rounded-none bg-light-surface dark:bg-dark-surface flex overflow-hidden border border-light-border dark:border-dark-border">
              <span
                className="w-2/5 bg-cobalt dark:bg-dark-secondary inline-block"
                aria-hidden="true"
              />
              <span
                className="w-1/4 bg-acid-lime inline-block"
                aria-hidden="true"
              />
              <span
                className="w-1/5 bg-light-on-background dark:bg-dark-on-background inline-block"
                aria-hidden="true"
              />
            </div>
            <span className="font-label text-label-mono-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              PDF · MEDIA · CODE · DOCS
            </span>
          </div>
        </div>

        {/* Main File Browser Pane (8 cols on sm+, full width on mobile) */}
        <div className="sm:col-span-8 p-3 sm:p-4 flex flex-col gap-3 sm:gap-4">
          {/* Breadcrumb & Signed Upload Action */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-light-border dark:border-dark-border">
            <span className="font-label text-label-mono-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {current.breadcrumb}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-mono-sm uppercase">
              <Upload size={12} strokeWidth={2} aria-hidden="true" />
              <span>Signed Upload</span>
            </span>
          </div>

          {/* Mobile Compact Spaces Pills */}
          <div className="flex sm:hidden flex-wrap gap-1.5">
            {spaceButtons.map((btn) => {
              const isSelected = activeSpace === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setActiveSpace(btn.key)}
                  className={`px-2 py-1 rounded-sm font-label text-label-mono-sm cursor-pointer ${
                    isSelected
                      ? "bg-acid-lime text-light-on-accent dark:text-dark-on-accent"
                      : "border border-light-border dark:border-dark-border bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          {/* Folders Row */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {current.folders.map((folder) => (
              <div
                key={folder}
                className="p-1.5 sm:p-2 rounded-sm border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface flex items-center gap-1 sm:gap-1.5 min-w-0"
              >
                <Folder
                  size={13}
                  strokeWidth={1.75}
                  className="text-cobalt dark:text-dark-secondary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-label text-label-mono-sm text-light-on-background dark:text-dark-on-background truncate">
                  {folder}
                </span>
              </div>
            ))}
          </div>

          {/* File Rows */}
          <div className="divide-y divide-light-border dark:divide-dark-border border-t border-b border-light-border dark:border-dark-border">
            {current.files.map((file) => (
              <div
                key={file.name}
                className="py-1.5 flex items-center justify-between gap-2"
              >
                <span className="inline-flex items-center gap-1.5 font-label text-label-mono-sm text-light-on-background dark:text-dark-on-background min-w-0">
                  {renderFileIcon(file.icon)}
                  <span className="truncate">{file.name}</span>
                </span>
                <span
                  className={`font-label text-label-mono-sm uppercase shrink-0 ${
                    file.highlight
                      ? "text-cobalt dark:text-acid-lime"
                      : "text-light-on-surface-muted dark:text-dark-on-surface-muted"
                  }`}
                >
                  {file.action}
                </span>
              </div>
            ))}
          </div>

          {/* Mobile Storage Breakdown */}
          <div className="flex sm:hidden flex-col gap-1 pt-1">
            <div className="w-full h-1.5 bg-light-surface dark:bg-dark-surface flex overflow-hidden border border-light-border dark:border-dark-border">
              <span
                className="w-2/5 bg-cobalt dark:bg-dark-secondary inline-block"
                aria-hidden="true"
              />
              <span
                className="w-1/4 bg-acid-lime inline-block"
                aria-hidden="true"
              />
              <span
                className="w-1/5 bg-light-on-background dark:bg-dark-on-background inline-block"
                aria-hidden="true"
              />
            </div>
            <span className="font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
              B2 BUCKET · PDF · MEDIA · CODE · DOCS
            </span>
          </div>
        </div>
      </div>

      {/* Desktop Mockup Footer */}
      <div className="hidden sm:flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-border dark:border-dark-border font-label text-label-mono-sm uppercase text-light-on-surface-muted dark:text-dark-on-surface-muted">
        <span>BACKBLAZE B2 PRIVATE BUCKET</span>
        <span>HMAC SHARE TOKENS · READ-ONLY PREVIEWS</span>
      </div>
    </div>
  );
}
