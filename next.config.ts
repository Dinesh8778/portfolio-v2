import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const baseCspDirectives = [
  "default-src 'self'",
  isDev
    ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'"
    : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
];

const defaultCsp = [
  ...baseCspDirectives,
  "frame-ancestors 'none'",
  "object-src 'none'",
].join("; ");

const pdfCsp = [
  ...baseCspDirectives,
  "frame-ancestors 'self'",
  "object-src 'self'",
].join("; ");

const commonSecurityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          ...commonSecurityHeaders,
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Content-Security-Policy",
            value: defaultCsp,
          },
        ],
      },
      {
        source: "/:path*.pdf",
        headers: [
          ...commonSecurityHeaders,
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Content-Security-Policy",
            value: pdfCsp,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
