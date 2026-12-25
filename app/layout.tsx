import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { siteConfig } from "@/lib/site";

const title = "Yanzhen Chen | Portfolio";
const description =
  "Computer science at the University of Toronto, software engineering at Bree, and interactive tools for exploring databases and operating systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: "%s | Yanzhen Chen" },
  description,
  keywords: [
    "Yanzhen Chen",
    "Software Developer",
    "University of Toronto",
    "Computer Science",
    "Machine Learning",
    "Portfolio",
    "Database Systems",
    "Operating Systems",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteConfig.url,
    title,
    description,
    siteName: siteConfig.name,
    images: ["/social.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/social.webp"],
  },
  icons: { icon: "/yc.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={GeistSans.variable}>
      <head>
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="be80316b-b3c0-4659-9eea-8f68076296f3"
        />
        <script defer src="https://webring.ca/embed.js" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
          storageKey="portfolio-theme"
        >
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="wrap">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
