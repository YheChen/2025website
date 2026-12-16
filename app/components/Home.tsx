import Image from "next/image";
import Link from "next/link";
import { FileText, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import AsciiArt from "./AsciiArt";

const facts = ["Computer Science", "Mathematics", "Statistics"];

export default function Home() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden scroll-mt-24"
    >
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <AsciiArt className="absolute right-4 top-24 hidden text-[0.7rem] leading-[0.9] text-foreground/[0.05] sm:block lg:right-16 lg:text-base" />
      </div>

      {/* Above the fold: present on arrival, never faded in. */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-24 text-center sm:px-6 md:py-32 lg:px-8 lg:py-36">
        <div className="flex flex-col items-center gap-6">
          {/* Avatar */}
          <div>
            <div className="rounded-full bg-border p-px">
              <Image
                src="/YanzhenSquare.webp"
                alt="Yanzhen Chen"
                width={208}
                height={208}
                priority
                className="h-44 w-44 rounded-full border-4 border-background object-cover sm:h-52 sm:w-52"
                draggable={false}
              />
            </div>
          </div>

          {/* Status pill */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground sm:rounded-full">
              <span
                aria-hidden
                className="h-2 w-2 flex-none rounded-full bg-success"
              />
              Seeking Summer 2027 Internship/Co-op Opportunities
            </span>
          </div>

          {/* Heading */}
          <div>
            <h1 className="text-balance text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              <span>Yanzhen Chen</span>
            </h1>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground sm:text-base">
              Computer Science · Mathematics · Statistics @ UofT
            </p>
          </div>

          <div>
            <p className="max-w-2xl text-pretty text-base leading-[1.55] text-muted-foreground sm:text-lg sm:leading-[1.5]">
              University of Toronto student passionate about software
              development, system design, and creating innovative solutions that
              solve real-world problems.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button variant="brand" size="lg" asChild>
              <Link href="#contact">Contact me</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#projects">View projects</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                <FileText className="h-4 w-4" />
                Resume
              </a>
            </Button>
          </div>

          {/* Meta row */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              Toronto, ON
            </span>
            {facts.map((fact) => (
              <span key={fact} className="inline-flex items-center gap-3">
                <span aria-hidden className="text-border">
                  /
                </span>
                {fact}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
