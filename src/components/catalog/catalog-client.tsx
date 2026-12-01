"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { PatternContent, ProblemContent } from "@/lib/content/schema";

const all = "All";

export function CatalogClient({
  patterns,
  problems,
}: {
  patterns: PatternContent[];
  problems: ProblemContent[];
}) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState(all);
  const [status, setStatus] = useState(all);
  const [topic, setTopic] = useState(all);

  const topics = useMemo(
    () => [...new Set(problems.flatMap((problem) => problem.topics))].sort(),
    [problems],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return problems.filter((problem) => {
      const searchable = [
        problem.title,
        problem.number.toString(),
        problem.patternSlug,
        ...problem.topics,
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!needle || searchable.includes(needle)) &&
        (difficulty === all || problem.difficulty === difficulty) &&
        (status === all || problem.status === status) &&
        (topic === all || problem.topics.includes(topic))
      );
    });
  }, [difficulty, problems, query, status, topic]);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-5xl p-3">
        <header className="mb-4">
          <h1 className="text-2xl font-semibold tracking-tight">Algorithm revision</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick a pattern or problem. Each page is one compact revision sheet.
          </p>
        </header>

        <section className="mb-4 grid gap-1 border bg-card p-1 md:grid-cols-[1fr_auto_auto_auto]">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search title, number, pattern, or topic"
            className="h-8 min-w-0 border bg-background px-2 text-sm outline-none focus:ring-1 focus:ring-ring"
            aria-label="Search catalog"
          />
          <FilterSelect label="Difficulty" value={difficulty} onChange={setDifficulty} options={["Easy", "Medium", "Hard"]} />
          <FilterSelect label="Status" value={status} onChange={setStatus} options={["core", "variant", "advanced"]} />
          <FilterSelect label="Topic" value={topic} onChange={setTopic} options={topics} />
        </section>

        <div className="space-y-3">
          {patterns.map((pattern) => {
            const group = filtered.filter((problem) => problem.patternSlug === pattern.slug);
            if (group.length === 0) return null;
            return (
              <section key={pattern.slug} className="border bg-card">
                <div className="flex items-start justify-between gap-3 border-b px-3 py-2">
                  <div>
                    <Link
                      href={`/patterns/${pattern.slug}`}
                      className="text-base font-semibold text-foreground underline-offset-4 hover:underline"
                    >
                      {pattern.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted-foreground">{pattern.summary}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[0.65rem] text-muted-foreground">
                    {group.length} problems
                  </span>
                </div>

                {group.map((problem) => (
                  <Link
                    key={problem.slug}
                    href={`/problems/${problem.slug}`}
                    className="grid grid-cols-[2.8rem_1fr_auto] items-center gap-2 border-b px-3 py-2 last:border-b-0 hover:bg-muted/50"
                  >
                    <span className="font-mono text-[0.68rem] text-muted-foreground">
                      #{problem.number}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">{problem.title}</div>
                      <div className="truncate text-[0.62rem] text-muted-foreground">
                        {problem.topics.join(" · ")}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Badge variant="outline">{problem.difficulty}</Badge>
                      <Badge variant="secondary">{problem.status}</Badge>
                    </div>
                  </Link>
                ))}
              </section>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="border border-dashed p-8 text-center">
            <h2 className="text-sm font-medium">No matching slides</h2>
            <p className="mt-1 text-xs text-muted-foreground">Clear a filter or broaden the search.</p>
          </div>
        ) : null}
      </div>
    </main>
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
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="h-8 min-w-28 border bg-background px-2 text-xs outline-none focus:ring-1 focus:ring-ring"
      aria-label={label}
    >
      <option>{all}</option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  );
}
