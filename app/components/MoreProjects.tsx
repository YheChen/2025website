"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";
import type { Project } from "./projects-data";

type MoreProjectsProps = {
  projects: Project[];
};

/**
 * The non-featured projects, collapsed behind a toggle. The cards are always
 * in the server HTML (just `hidden`), so they stay crawlable and work without JS
 * once expanded.
 */
export default function MoreProjects({ projects }: MoreProjectsProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  if (projects.length === 0) return null;

  return (
    <div className="mt-10">
      <div className="flex justify-center">
        <Button
          variant="outline"
          size="lg"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Show fewer projects" : `Show ${projects.length} more projects`}
          <ChevronDown
            className={cn(
              "h-4 w-4 motion-safe:transition-transform motion-safe:duration-200",
              open && "rotate-180"
            )}
          />
        </Button>
      </div>

      <div
        id={panelId}
        hidden={!open}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            delay={(index % 3) * 0.08}
          />
        ))}
      </div>
    </div>
  );
}
