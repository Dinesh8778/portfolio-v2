import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { getSiteUrl } from "@/lib/site-config";
import "./globals.css";

const spaceGrotesk = localFont({
  src: [
    {
      path: "./fonts/space-grotesk-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geistSans = localFont({
  src: [
    {
      path: "./fonts/geist-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/geist-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: [
    {
      path: "./fonts/geist-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/geist-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: {
    canonical: "/",
  },
  title: "Dinesh Kumar S — Software Developer",
  description:
    "Portfolio of Dinesh Kumar, Information Technology student building practical full-stack web applications with Java, Python, Django, Next.js, and SQL.",
  keywords: [
    "Dinesh Kumar",
    "Dinesh Kumar S",
    "Portfolio",
    "Software Developer",
    "Next.js",
    "Django",
    "Python Developer",
    "Java Developer",
    "B.Tech IT",
  ],
  authors: [{ name: "Dinesh Kumar" }],
  openGraph: {
    title: "Dinesh Kumar — Software Developer Portfolio",
    description:
      "Editorial engineering journal & software developer portfolio of Dinesh Kumar.",
    url: "/",
    siteName: "Dinesh Kumar Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dinesh Kumar — Software Developer Portfolio",
    description:
      "Software developer building practical web applications with Java, Python, Django, Next.js, and SQL.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F0E9" },
    { media: "(prefers-color-scheme: dark)", color: "#111411" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body transition-colors duration-300 ease-[cubic-bezier(0.2,0,0,1)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-sm focus:bg-acid-lime focus:text-light-on-accent focus:border focus:border-light-primary focus:font-label focus:text-label-mono focus:uppercase"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="dk-theme"
          disableTransitionOnChange
        >
          <Navbar />
          <div className="flex-grow">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
