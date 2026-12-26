/*
 * Shell of every page: metadata, security policy, skip link, header and
 * footer. The provider of the offers wraps the header too, because the menu
 * sets the same filters as the panel beside the list. The structured data
 * lets search engines describe the site without guessing from the page.
 */
import "@mantine/core/styles.css";

import type { Metadata, Viewport } from "next";
import { ColorSchemeScript } from "@mantine/core";

import { figtreeBold, inter } from "./fonts";
import { JobOffersProvider } from "@/providers/JobOffersContext";
import ThemeRegistry from "@/providers/ThemeRegistry";

import "@/css/mantine-theme.css";
import "@/css/app.scss";
import "@/css/devicon.scss";
import Header from "@/components/Header";
import SkipLink from "@/components/SkipLink";
import SupportLinks from "@/components/SupportLinks";

export const metadata: Metadata = {
  metadataBase: new URL("https://bitrecruit.dawidolko.pl"),
  title: "IT jobs in Poland and Europe with salaries | BitRecruit",
  description:
    "Browse IT jobs in Poland and Europe by technology, seniority and salary range, on a contract or B2B. A demo job board for developers built with Next.js and TypeScript.",
  alternates: {
    canonical: "https://bitrecruit.dawidolko.pl/",
  },
  openGraph: {
    type: "website",
    url: "https://bitrecruit.dawidolko.pl/",
    siteName: "BitRecruit",
    title: "IT jobs in Poland and Europe with salaries | BitRecruit",
    description:
      "Browse developer roles by technology, seniority and salary. A frontend-only job board built with Next.js.",
    locale: "en_US",
    images: [
      {
        url: "https://bitrecruit.dawidolko.pl/og-image.png",
        width: 1200,
        height: 630,
        alt: "Job offers on BitRecruit with seniority and salary ranges, beside the filters",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT jobs in Poland and Europe with salaries | BitRecruit",
    description:
      "Browse developer roles by technology, seniority and salary.",
    images: ["https://bitrecruit.dawidolko.pl/og-image.png"],
  },
  referrer: "strict-origin-when-cross-origin",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0a09",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"
        />
        <script src="/a11y/a11y-panel.js" data-accent="#1d4ed8" defer></script>
        <script src="/pwa.js" defer></script>
        <script src="/support/support-button.js" defer></script>
        <ColorSchemeScript forceColorScheme="dark" />
      </head>
      <body
        className={[
          inter.variable,
          figtreeBold.variable,
        ].join(" ")}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "BitRecruit",
              url: "https://bitrecruit.dawidolko.pl/",
              description:
                "IT job board with developer roles filterable by technology, seniority and salary.",
              author: {
                "@type": "Person",
                name: "Dawid Olko",
                url: "https://dawidolko.pl",
              },
            }),
          }}
        />
        <SkipLink />
        <ThemeRegistry>
          <JobOffersProvider>
            <Header />
            {children}
          </JobOffersProvider>
          <footer className="site-footer">
            <SupportLinks />
            <p>
              BitRecruit, a demonstration IT job board. Built by{" "}
              <a href="https://dawidolko.pl" rel="noopener noreferrer" target="_blank">
                Dawid Olko
              </a>
              .
            </p>
          </footer>
        </ThemeRegistry>
      </body>
    </html>
  );
}
