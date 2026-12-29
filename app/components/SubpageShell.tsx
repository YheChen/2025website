import Link from "next/link";
import { Github, Linkedin, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
/**
 * Header and footer shared by the standalone pages (/blog, /projects).
 * `banner` renders between the header and the page content.
 */
export default function SubpageShell({
  children,
  banner,
}: {
  children: React.ReactNode;
  banner?: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="focus-ring whitespace-nowrap rounded-sm text-base font-semibold tracking-tight"
            aria-label="Yanzhen Chen, home"
          >
            Yanzhen Chen
          </Link>
          <nav className="flex items-center sm:gap-1">
            {/* On phones the name on the left is the home link, so the rest fits. */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
              asChild
            >
              <Link href="/">Home</Link>
            </Button>
            <Button variant="ghost" size="sm" className="px-2 sm:px-4" asChild>
              <Link href="/projects">Projects</Link>
            </Button>
            <Button variant="ghost" size="sm" className="px-2 sm:px-4" asChild>
              <Link href="/blog">Blog</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 sm:w-10"
              asChild
            >
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-8 sm:w-10"
              asChild
            >
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          </nav>
        </div>
      </header>

      {banner}

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-5 py-8 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Yanzhen Chen
          </p>
          <div className="flex items-center gap-5 text-sm">
            <Link
              href="/"
              className="focus-ring rounded-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Home
            </Link>
            <a
              href={siteConfig.eats}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <UtensilsCrossed className="h-4 w-4" />
              TorontoEats
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
