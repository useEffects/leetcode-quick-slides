import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function SlidePanel({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card size="sm" className={cn("min-h-0 gap-0 py-0 ring-0", className)}>
      <CardHeader className="px-3 py-2">
        <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
          {title}
        </h2>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col px-3 pb-3">
        {children}
      </CardContent>
    </Card>
  );
}
