import Image from "next/image";
import { Plus } from "lucide-react";
import { experience } from "./resume-data";

export default function Experience() {
  return (
    <section tabIndex={-1} id="experience" className="chapter">
      <h2>Experience</h2>
      {experience.map((job) => (
        <article key={job.org} className="job">
          <Image
            src={job.logo}
            width={52}
            height={52}
            alt=""
            className="employer-logo"
          />
          <div className="job-title">
            <h3>{job.role}</h3>
            <p className="meta">
              <strong>
                {job.org}
                {job.batch && ` (${job.batch})`}
              </strong>{" "}
              · {job.place}
            </p>
          </div>
          <span className="date">{job.period}</span>
          <div className="job-body">
            <p>
              {job.summary}
              {job.scale && (
                <>
                  <strong>{job.scale}</strong>
                  {job.impact}
                </>
              )}
            </p>
            <details>
              <summary>
                <Plus />
                {job.more}
              </summary>
              <ul className="notes">
                {job.details.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </details>
          </div>
        </article>
      ))}
    </section>
  );
}
