import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Two-digit index shown before the label, e.g. "02". */
  index?: string;
  /** Short eyebrow label, e.g. "About". */
  label: string;
  title: string;
  description?: string;
  className?: string;
};

/**
 * Section headings are present on arrival rather than revealed on scroll: they
 * are the landmark a reader scans for, so fading them in costs more than it adds.
 */
export default function SectionHeading({
  index,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="eyebrow">
        {index && (
          <span className="tabular-nums text-muted-foreground">{index}</span>
        )}
        {label}
      </span>
      <h2 className="text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-foreground md:text-4xl lg:text-5xl lg:leading-[1.05]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-pretty text-base leading-[1.55] text-muted-foreground md:text-lg md:leading-[1.5]">
          {description}
        </p>
      )}
    </div>
  );
}
