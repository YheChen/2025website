import Image from "next/image";
import Reveal from "./Reveal";
import type { ResumeEntry } from "./resume-data";

type ResumeCardProps = ResumeEntry & {
  delay?: number;
};

export default function ResumeCard({
  logo,
  logoAlt,
  role,
  org,
  period,
  bullets,
  delay = 0,
}: ResumeCardProps) {
  return (
    <Reveal delay={delay}>
      <article className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors duration-150 hover:border-foreground/25 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="flex-shrink-0">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border bg-logo-surface">
              <Image
                src={logo}
                alt={logoAlt}
                width={56}
                height={56}
                className="h-full w-full object-cover"
                draggable={false}
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {role}
              </h3>
              <span className="shrink-0 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {period}
              </span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-muted-foreground">
              {org}
            </p>

            {bullets.length > 0 && (
              <ul className="mt-4 flex max-w-3xl flex-col gap-y-2 text-sm leading-[1.5] text-muted-foreground">
                {bullets.map((bullet, i) => (
                  <li key={i} className="relative pl-5 text-pretty">
                    <span
                      aria-hidden
                      className="absolute left-0 top-[0.5em] h-1.5 w-1.5 rounded-full bg-muted-foreground/60"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
