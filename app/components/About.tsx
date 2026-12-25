import Section from "./Section";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const paragraphs = [
  "I'm a Computer Science Major at the University of Toronto with minors in Mathematics and Statistics. I have a strong foundation in programming principles and a passion for building efficient, reliable software.",
  "My academic journey combines mathematical rigor with hands-on software development. I'm particularly interested in software development and systems, designing full-stack applications, backend services, and developer tooling that solve real-world problems.",
  "I've been actively involved in the Computer Science Student Union as the President, after serving as Vice President of External Relations for two years, where I secured sponsorships and organized events to enhance professional development opportunities for students.",
  "Most recently, I interned at Bree (YC S21), where I worked on payments reliability and led the migration of the production mobile app to Expo Router. Outside of work, I build projects from first principles, including a database engine, an operating-systems lab, and a multiplayer game engine.",
];

const highlights = [
  { label: "Education", value: "HBSc Computer Science, Math & Stats minors" },
  {
    label: "Focus",
    value: "Software development, systems & full-stack engineering",
  },
  {
    label: "Building",
    value: "TorontoGuessr, NovaOS & ChenDB",
  },
];

export default function About() {
  return (
    <Section id="about">
      {/* The heading sits outside the grid so it gets the full measure and
          doesn't hyphenate across three lines in a narrow column. */}
      <SectionHeading
        index="01"
        label="About"
        title="Turning ideas into polished, real-world software."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="space-y-5 text-base leading-[1.55] text-muted-foreground md:text-lg md:leading-[1.5]">
          {paragraphs.map((text, i) => (
            <p key={i} className="text-pretty">
              {text}
            </p>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h3 className="eyebrow mb-5">At a glance</h3>
            <dl className="divide-y divide-border">
              {highlights.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.06em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-pretty text-sm text-foreground/90">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
