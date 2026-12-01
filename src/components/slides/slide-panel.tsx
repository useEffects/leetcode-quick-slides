import { cn } from "@/lib/utils";

export function SlidePanel({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("min-h-0 overflow-hidden bg-card/55", className)}>
      <header className="flex items-center justify-between gap-3 px-3 pt-2">
        <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
          {title}
        </h2>
        {action}
      </header>
      <div className="flex min-h-0 flex-1 flex-col px-3 pb-3 pt-2">{children}</div>
    </section>
  );
}
