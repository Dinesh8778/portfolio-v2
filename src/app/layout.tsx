import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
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
    url: "https://dinesh8778.github.io",
    siteName: "Dinesh Kumar Portfolio",
    locale: "en_US",
    type: "website",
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
