"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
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
    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:py-10">
      <header className="mb-6">
        <Badge className="mb-3">Content index</Badge>
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Revision catalog</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Compact, checked-in slides grouped by reusable problem-solving pattern.
        </p>
      </header>

      <section className="sticky top-2 z-10 mb-6 grid gap-2 rounded-xl border border-border/70 bg-background/90 p-2.5 shadow-lg backdrop-blur md:grid-cols-[1fr_auto_auto_auto]">
        <label className="flex items-center gap-2 rounded-lg border border-border bg-card px-3">
          <Search className="size-4 text-muted-foreground" aria-hidden="true" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search number, title, pattern, topic…"
            className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </label>
        <FilterSelect label="Difficulty" value={difficulty} onChange={setDifficulty} options={["Easy", "Medium", "Hard"]} />
        <FilterSelect label="Status" value={status} onChange={setStatus} options={["core", "variant", "advanced"]} />
        <FilterSelect label="Topic" value={topic} onChange={setTopic} options={topics} />
      </section>

      {patterns.map((pattern) => {
        const group = filtered.filter((problem) => problem.patternSlug === pattern.slug);
        if (group.length === 0) return null;
        return (
          <section key={pattern.slug} className="mb-8">
            <div className="mb-3 flex items-end justify-between gap-4">
              <div>
                <Link
                  href={`/patterns/${pattern.slug}`}
                  className="group inline-flex items-center gap-1.5 text-xl font-bold hover:text-mauve"
                >
                  {pattern.title}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <p className="mt-1 max-w-2xl text-xs text-muted-foreground">{pattern.summary}</p>
              </div>
              <span className="font-mono text-xs text-muted-foreground">{group.length} slides</span>
            </div>
            <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
              {group.map((problem) => (
                <Link
                  key={problem.slug}
                  href={`/problems/${problem.slug}`}
                  className="grid grid-cols-[3.2rem_1fr_auto] items-center gap-3 border-b border-border/60 px-3 py-2.5 last:border-0 hover:bg-muted/50"
                >
                  <span className="font-mono text-xs text-muted-foreground">#{problem.number}</span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{problem.title}</div>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {problem.topics.map((item) => (
                        <span key={item} className="text-[0.6rem] text-subtext0">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="outline">{problem.difficulty}</Badge>
                    <Badge variant="secondary">{problem.status}</Badge>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center">
          <SlidersHorizontal className="mx-auto mb-3 size-8 text-muted-foreground" />
          <h2 className="font-semibold">No slides match these filters</h2>
          <p className="mt-1 text-sm text-muted-foreground">Clear a filter or try a broader search.</p>
        </div>
      ) : null}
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
    <label className="flex items-center gap-2 rounded-lg border border-border bg-card px-2">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 min-w-28 bg-transparent text-xs font-medium outline-none"
        aria-label={label}
      >
        <option>{all}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
