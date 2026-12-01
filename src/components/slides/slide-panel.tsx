import { cn } from "@/lib/utils";

export function SlidePanel({
  title,
  eyebrow,
  children,
  className,
}: {
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "min-h-0 overflow-hidden rounded-xl border border-border/70 bg-card/80 p-3 shadow-sm",
        className,
      )}
    >
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-lavender">
          {title}
        </h2>
        {eyebrow ? (
          <span className="text-[0.62rem] font-medium text-muted-foreground">{eyebrow}</span>
        ) : null}
      </div>
      {children}
    </section>
  );
}
