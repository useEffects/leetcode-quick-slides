"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { BookOpenCheck, Library, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppHeader() {
  const { theme, setTheme } = useTheme();
  const activeTheme = theme ?? "mocha";
  const nextTheme =
    activeTheme === "mocha" ? "latte" : activeTheme === "latte" ? "system" : "mocha";

  return (
    <header className="app-header flex h-13 shrink-0 items-center justify-between border-b border-border/70 bg-background/90 px-3 backdrop-blur md:px-5">
      <Link
        href="/patterns/cyclic-sort"
        className="flex items-center gap-2 font-semibold tracking-tight"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground">
          <BookOpenCheck className="size-4" aria-hidden="true" />
        </span>
        <span>Quick Slides</span>
      </Link>

      <nav className="flex items-center gap-1" aria-label="Primary navigation">
        <Button render={<Link href="/catalog" />} nativeButton={false} variant="ghost" size="sm">
          <Library data-icon="inline-start" />
          Catalog
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Cycle color theme"
          title="Cycle Mocha, Latte, and system themes"
          onClick={() => setTheme(nextTheme)}
        >
          <Palette />
        </Button>
      </nav>
    </header>
  );
}
