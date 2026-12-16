import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * Standard page section: consistent vertical rhythm, scroll-margin for the
 * sticky navbar, and a centered content container. Keep the outer <section>
 * full-bleed so decorative backgrounds can extend edge to edge.
 *
 * Every section shares one container width so the content spine never shifts
 * as you scroll; the header, footer and hero use the same width by hand.
 */
export default function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 md:py-24", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
