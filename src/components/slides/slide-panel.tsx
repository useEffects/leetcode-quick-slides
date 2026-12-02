import { cn } from "@/lib/utils";

export function SlidePanel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("flex min-h-0 flex-col overflow-hidden", className)}>
      {title || action ? (
        <header className="flex items-center justify-between gap-2 px-2 pt-1">
          {title ? (
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
              {title}
            </h2>
          ) : (
            <span />
          )}
          {action}
        </header>
      ) : null}
      <div className="flex min-h-0 flex-1 flex-col px-2 pb-1 pt-1">{children}</div>
    </section>
  );
}
