import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { allProjects, featuredProjects } from "./projects-data";

export default function FeaturedProjects() {
  return (
    <>
      {/* Keeps old /#projects links landing here. */}
      <div id="projects" aria-hidden className="scroll-mt-24" />
      <Section
        id="featured"
        className="border-y border-border"
      >
        <SectionHeading
          index="02"
          label="Featured projects"
          title="Things I've designed, built, and shipped."
          description="A selection of personal projects, hackathon builds, and tools, spanning web apps, machine learning, and developer utilities."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              delay={(index % 2) * 0.08}
            />
          ))}
        </div>

        <Reveal
          delay={0.1}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button variant="outline" size="lg" asChild>
            <Link href="/projects">
              See all {allProjects.length} projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a href="https://github.com/YheChen" target="_blank" rel="noreferrer">
              View all on GitHub
              <Github className="h-4 w-4" />
            </a>
          </Button>
        </Reveal>
      </Section>
    </>
  );
}
