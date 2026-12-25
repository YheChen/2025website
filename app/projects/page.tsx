import type { Metadata } from "next";
import { Github } from "lucide-react";

import { Button } from "@/components/ui/button";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import { allProjects } from "../components/projects-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project by Yanzhen Chen: personal projects, hackathon builds, and tools spanning web apps, systems, machine learning, and developer utilities.",
};

export default function ProjectsPage() {
  return (
    <Section>
      <SectionHeading
        label="Projects"
        title="Everything I've built."
        description="The full list of personal projects, hackathon builds, and tools, spanning web apps, systems, machine learning, and developer utilities."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allProjects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            delay={(index % 3) * 0.08}
          />
        ))}
      </div>

      <Reveal delay={0.1} className="mt-12 flex justify-center">
        <Button variant="outline" size="lg" asChild>
          <a href="https://github.com/YheChen" target="_blank" rel="noreferrer">
            View all on GitHub
            <Github className="h-4 w-4" />
          </a>
        </Button>
      </Reveal>
    </Section>
  );
}
