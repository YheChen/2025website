import { Plus } from "lucide-react";
import { coursework, skills } from "./resume-data";
export default function Education() {
  return (
    <section tabIndex={-1} className="chapter study" id="education">
      <h2>Education &amp; skills</h2>
      <div className="study-grid">
        <div>
          <h3>University of Toronto</h3>
          <p>
            Honours Bachelor of Science with co-op. Computer Science major with
            minors in Mathematics and Statistics.
          </p>
          <p className="meta">Sep 2023 – Apr 2028 (expected)</p>
          <p className="meta">CS GPA 3.82 &nbsp;·&nbsp; Cumulative GPA 3.33</p>
          <details>
            <summary>
              <Plus />
              Coursework
            </summary>
            <ul className="courses">
              {coursework.map((course) => {
                const [code, title] = course.split(": ");
                return (
                  <li key={code}>
                    <span>{code}</span>
                    {title}
                  </li>
                );
              })}
            </ul>
          </details>
        </div>
        <div id="skills">
          <h3>Technical skills</h3>
          <dl>
            {Object.entries(skills).map(([title, tools]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
