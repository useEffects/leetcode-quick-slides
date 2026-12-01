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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
      ]
        .join(" ")
        .toLowerCase();
      return (
        (!needle || searchable.includes(needle)) &&
        (difficulty === all || problem.difficulty === difficulty)
      );
    });
  }, [difficulty, problems, query]);

  const patternBySlug = useMemo(
    () => new Map(patterns.map((pattern) => [pattern.slug, pattern])),
    [patterns],
  );

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 md:py-14">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">Problems</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Compact algorithm revision sheets.
          </p>
        </header>

        <div className="mb-4 flex flex-row flex-wrap gap-2">
          <Input
            className="min-w-52 flex-1"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search problems"
            aria-label="Search catalog"
          />
          <FilterSelect
            label="Difficulty"
            value={difficulty}
            onChange={setDifficulty}
            options={["Easy", "Medium", "Hard"]}
          />
        </div>

        {patterns.map((pattern) => (
          <Card key={pattern.slug} size="sm" className="mb-4">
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
              <CardAction className="font-mono text-xs text-muted-foreground">
                {pattern.problemSlugs.length} problems
              </CardAction>
            </CardHeader>
          </Card>
        ))}

        <Card className="gap-0 py-0">
          <CardContent className="px-0">
            <Table style={{ minWidth: "42rem" }}>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">#</TableHead>
                  <TableHead>Problem</TableHead>
                  <TableHead>Pattern</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((problem) => (
                  <TableRow key={problem.slug}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {problem.number}
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/problems/${problem.slug}`}
                        className="font-medium underline-offset-4 hover:underline"
                      >
                        {problem.title}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/patterns/${problem.patternSlug}`}
                        className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                      >
                        {patternBySlug.get(problem.patternSlug)?.title}
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{problem.difficulty}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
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
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {filtered.length === 0 ? (
              <p className="p-8 text-center text-sm text-muted-foreground">
                No matching problems.
              </p>
            ) : null}
          </CardContent>
        </Card>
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
