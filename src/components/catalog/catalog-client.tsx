"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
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
        (difficulty === all || problem.difficulty === difficulty)
      );
    });
  }, [difficulty, problems, query]);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-4xl px-4 py-10 md:py-16">
        <header className="mb-8 space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Quick Slides</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Compact visual revision for algorithm patterns and interview problems.
          </p>
        </header>

        <Card size="sm" className="mb-6">
          <CardContent className="flex flex-row flex-wrap gap-3">
            <Input
              className="min-w-52 flex-1"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title or number"
              aria-label="Search catalog"
            />
            <FilterSelect
              label="Difficulty"
              value={difficulty}
              onChange={setDifficulty}
              options={["Easy", "Medium", "Hard"]}
            />
          </CardContent>
        </Card>

        <div className="space-y-3">
          {patterns.map((pattern) => {
            const group = filtered.filter((problem) => problem.patternSlug === pattern.slug);
            if (group.length === 0) return null;
            return (
              <Card key={pattern.slug}>
                <CardHeader>
                  <CardTitle>
                    <Link
                      href={`/patterns/${pattern.slug}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {pattern.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{pattern.summary}</CardDescription>
                  <CardAction>
                    <span className="font-mono text-xs text-muted-foreground">
                    {group.length} problems
                    </span>
                  </CardAction>
                </CardHeader>

                <CardContent className="space-y-0">
                  {group.map((problem, problemIndex) => (
                    <div key={problem.slug}>
                      {problemIndex > 0 ? <Separator /> : null}
                      <div className="flex flex-row flex-wrap items-center gap-3 py-3">
                        <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">
                          #{problem.number}
                        </span>
                        <Link
                          href={`/problems/${problem.slug}`}
                          className="min-w-40 flex-1 text-sm font-medium underline-offset-4 hover:underline"
                        >
                          {problem.title}
                        </Link>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary">{problem.difficulty}</Badge>
                          <Button
                            render={<Link href={`/problems/${problem.slug}`} />}
                            nativeButton={false}
                            variant="default"
                            size="sm"
                          >
                            Review
                          </Button>
                          <Button
                            render={
                              <a
                                href={problem.leetcodeUrl}
                                target="_blank"
                                rel="noreferrer"
                              />
                            }
                            nativeButton={false}
                            variant="outline"
                            size="sm"
                          >
                            LeetCode
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="p-8 text-center">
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
