"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ExternalLink,
  ListChecks,
  Orbit,
  RefreshCcw,
  Search,
  Tally5,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { PatternContent, ProblemContent } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

const all = "All";

function PatternIcon({ slug }: { slug: string }) {
  if (slug === "array-counting") {
    return <Tally5 className="size-4" aria-hidden="true" />;
  }
  if (slug === "cyclic-sort") {
    return <RefreshCcw className="size-4" aria-hidden="true" />;
  }
  if (slug === "cycle-detection") {
    return <Orbit className="size-4" aria-hidden="true" />;
  }
  return <ListChecks className="size-4" aria-hidden="true" />;
}

export function CatalogClient({
  patterns,
  problems,
}: {
  patterns: PatternContent[];
  problems: ProblemContent[];
}) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState(all);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return problems.filter((problem) => {
      const searchable = [
        problem.title,
        problem.number.toString(),
        problem.patternSlug,
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!needle || searchable.includes(needle)) &&
        (difficulty === all || problem.difficulty === difficulty)
      );
    });
  }, [difficulty, problems, query]);
  const sections = useMemo(() => {
    const patternSections = patterns.map((pattern) => ({
      key: pattern.slug,
      order: pattern.sequenceOrder,
      pattern,
      title: pattern.title,
      summary: pattern.summary,
      problems: filtered.filter(
        (problem) => problem.patternSlug === pattern.slug,
      ),
    }));
    const standalone = filtered.filter((problem) => problem.patternSlug === null);

    return [
      ...patternSections,
      ...(standalone.length > 0
        ? [{
            key: "standalone",
            order: Math.min(...standalone.map((problem) => problem.sequenceOrder)),
            pattern: null,
            title: "Standalone",
            summary: "Source-ordered array problems that do not need a reusable pattern template.",
            problems: standalone,
          }]
        : []),
    ].sort((left, right) => left.order - right.order);
  }, [filtered, patterns]);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 md:py-14">
        <header className="mb-7">
          <div className="flex items-center gap-2">
            <ListChecks className="size-5 text-primary" aria-hidden="true" />
            <h1 className="text-2xl font-semibold tracking-tight">Problems</h1>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Compact algorithm revision sheets grouped by pattern.
          </p>
        </header>

        <div className="mb-8 flex flex-row flex-wrap gap-2">
          <label className="flex min-w-52 flex-1 items-center gap-2">
            <Search
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search problems"
              aria-label="Search catalog"
            />
          </label>
          <FilterSelect
            label="Difficulty"
            value={difficulty}
            onChange={setDifficulty}
            options={["Easy", "Medium", "Hard"]}
          />
        </div>

        <div className="space-y-9">
          {sections.map((section) => {
            const group = section.problems;
            if (group.length === 0) return null;
            const canonical = group.filter(
              (problem) => problem.catalogRole === "canonical",
            );
            const extensions = group.filter(
              (problem) => problem.catalogRole === "extension",
            );

            return (
              <section key={section.key} aria-labelledby={`${section.key}-title`}>
                <header className="mb-2 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    {section.pattern ? (
                      <Link
                        href={`/patterns/${section.pattern.slug}`}
                        className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline"
                      >
                        <PatternIcon slug={section.pattern.slug} />
                        <span id={`${section.key}-title`}>{section.title}</span>
                      </Link>
                    ) : (
                      <div className="inline-flex items-center gap-2 font-semibold">
                        <RefreshCcw className="size-4" aria-hidden="true" />
                        <span id={`${section.key}-title`}>{section.title}</span>
                      </div>
                    )}
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {section.summary}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {group.length}
                  </span>
                </header>

                <ProblemList problems={canonical} />
                {extensions.length > 0 ? (
                  <div className="mt-4">
                    <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-wider text-muted-foreground">
                      Extensions
                    </p>
                    <ProblemList problems={extensions} />
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No matching problems.
          </p>
        ) : null}
      </div>
    </main>
  );
}

function ProblemList({ problems }: { problems: ProblemContent[] }) {
  return (
    <div className="divide-y divide-border/60">
      {problems.map((problem) => (
        <article
          key={problem.slug}
          className="flex flex-row flex-wrap items-center gap-3 py-3"
        >
          <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">
            #{problem.number}
          </span>
          <Link
            href={`/problems/${problem.slug}`}
            className="group min-w-40 flex-1 text-sm font-medium underline-offset-4 hover:underline"
          >
            <span>{problem.title}</span>
          </Link>
          <Badge variant="secondary">{problem.difficulty}</Badge>
          <a
            href={problem.leetcodeUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "inline-flex items-center gap-1 text-xs text-muted-foreground",
              "underline-offset-4 hover:text-foreground hover:underline",
            )}
          >
            LeetCode
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </article>
      ))}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <Select
      value={value}
      onValueChange={(nextValue) => onChange(nextValue ?? all)}
    >
      <SelectTrigger size="sm" className="w-36" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={all}>{all}</SelectItem>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
