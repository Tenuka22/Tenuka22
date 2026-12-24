import { Reveal } from "@/components/motion/reveal";

/** Rounded panel for one part of a spec, revealed on scroll like the home page. */
export const SrsCard = ({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <Reveal className={className}>
    <section className="border-border bg-background/85 flex h-full flex-col gap-5 rounded-3xl border p-6 sm:p-8">
      <h2 className="text-foreground text-lg font-medium tracking-tight">
        {title}
      </h2>
      <div className="text-sm leading-relaxed sm:text-base">{children}</div>
    </section>
  </Reveal>
);
