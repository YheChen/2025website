import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { visibleProjects } from "../components/projects-data";
import { ProjectLinks } from "../components/Projects";

export const metadata = {
  title: "Project archive",
  description:
    "Yanzhen Chen’s systems projects, developer tools, games, web apps and experiments.",
};
const categories = Array.from(
  new Set([
    "Systems & developer tools",
    ...visibleProjects.map((p) => p.category ?? "Other projects"),
  ]),
);
export default function Archive() {
  return (
    <div className="subpage">
      <Link className="action-link" href="/#projects">
        <ArrowLeft /> Selected projects
      </Link>
      <h1>Project archive</h1>
      <nav className="jump-links" aria-label="Project categories">
        {categories.map((name, i) => (
          <a key={name} href={`#group-${i}`}>
            {name}
          </a>
        ))}
      </nav>
      {categories.map((name, i) => (
        <section key={name} className="chapter directory" id={`group-${i}`}>
          <h2>{name}</h2>
          {visibleProjects
            .filter((p) => (p.category ?? "Other projects") === name)
            .map((project) => (
              <article key={project.title}>
                <h3>{project.title}</h3>
                <div>
                  <p>{project.description}</p>
                  <p className="meta">{project.tech.join(", ")}</p>
                </div>
                <ProjectLinks project={project} />
              </article>
            ))}
        </section>
      ))}
    </div>
  );
}
