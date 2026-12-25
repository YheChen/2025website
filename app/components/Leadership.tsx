import { Plus } from "lucide-react";
import { leadership } from "./resume-data";
export default function Leadership() {
  return (
    <section tabIndex={-1} id="leadership" className="chapter">
      <h2>Leadership &amp; open source</h2>
      {leadership.map((group) => (
        <details className="organization" key={group.org}>
          <summary>
            <span className="org-name">{group.org}</span>
            <span>{group.highlight}</span>
            <Plus />
          </summary>
          <div className="progression">
            {group.roles.map((item) => (
              <div key={item.title}>
                <div className="role">
                  <strong>{item.title}</strong>
                  <span className="date">{item.period}</span>
                </div>
                <p>{item.note}</p>
              </div>
            ))}
          </div>
        </details>
      ))}
    </section>
  );
}
