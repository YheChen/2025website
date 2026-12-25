import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Maximize2 } from "lucide-react";
import { visibleProjects, type Project } from "./projects-data";

const features = [
  {
    title: "TorontoGuessr",
    caption: "TorontoGuessr home screen",
    alt: "TorontoGuessr’s five-round Street View game with a red 501 streetcar on Queen Street.",
    text: "Can you place a Toronto intersection from a shop sign or a streetcar stop? I built a five-round Street View game with private multiplayer rooms and a daily challenge.",
    detail:
      "I wrote APIs to pick from 2,000+ curated locations and store scores in PostgreSQL. Players have finished over 4,000 games.",
    stack: "Next.js, Supabase, Google Maps",
  },
  {
    title: "ChenDB",
    caption: "Seven records in a B+ tree leaf",
    alt: "ChenDB’s page inspector showing the header, slot directory and seven records in a B+ tree leaf.",
    text: "I wrote a relational database in Python and built an explorer that lets you inspect individual bytes on a storage page.",
    detail:
      "A cost-based planner chooses between scans and B+ tree indexes. I kept older row versions for concurrent readers (MVCC) and added a write-ahead log for crash recovery.",
    stack: "Python, Pyodide, React",
  },
  {
    title: "NovaOS",
    caption: "Register R0 holds the sum, 15",
    alt: "NovaOS paused on an addition, with the debugger showing 15 in register R0.",
    text: "I built a browser lab where you can compile a C‑like program, step through instructions and rewind to see how a register changed.",
    detail:
      "My 32-bit virtual machine and microkernel handle scheduling, memory and system calls. Deterministic replay lets the debugger reconstruct earlier CPU states.",
    stack: "TypeScript, React, Turborepo",
  },
];

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="links">
      {project.demo && (
        <a href={project.demo} aria-label={`Live demo of ${project.title}`}>
          Live demo <ArrowUpRight />
        </a>
      )}
      <a
        href={project.github}
        aria-label={`Source code for ${project.title} on GitHub`}
      >
        Source <ArrowUpRight />
      </a>
    </div>
  );
}

export default function Projects() {
  return (
    <section tabIndex={-1} id="projects" className="chapter">
      <div className="pair project-heading">
        <h2>Selected projects</h2>
        <Link href="/projects" className="action-link">
          All projects <ArrowRight />
        </Link>
      </div>
      <div className="features">
        {features.map(({ title, alt, text, detail, stack, caption }) => {
          const project = visibleProjects.find((item) => item.title === title)!;
          const game = title === "TorontoGuessr";
          return (
            <article
              id={title.toLowerCase()}
              key={title}
              className={game ? "game" : "system"}
            >
              <a
                className="screenshot"
                href={project.imgSrc}
                aria-label={`${caption}. View full-size ${title} screenshot in a new tab`}
                target="_blank"
                rel="noreferrer"
              >
                <picture>
                  <source
                    media="(max-width: 32rem)"
                    srcSet={`/projects/${title}Mobile.webp`}
                  />
                  <Image
                    src={`/projects/${title}Preview.webp`}
                    width={game ? 1280 : 1216}
                    height={game ? 848 : 678}
                    alt={alt}
                  />
                </picture>
                <span className="caption">
                  {caption}
                  <span>
                    Full size <Maximize2 />
                  </span>
                </span>
              </a>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <p>{detail}</p>
                <p className="meta">{stack}</p>
                <ProjectLinks project={project} />
              </div>
            </article>
          );
        })}
      </div>
      <Link href="/projects" className="archive-link">
        Browse all {visibleProjects.length} projects <ArrowRight />
      </Link>
    </section>
  );
}
