"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import type { PatternContent, ProblemContent, SlideContent } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import { RevisionControls } from "./revision-controls";
import { SlidePanel } from "./slide-panel";
import { WalkthroughCard } from "./walkthrough-card";

function ProblemSwitcher({
  pattern,
  problems,
  current,
}: {
  pattern: PatternContent;
  problems: ProblemContent[];
  current: SlideContent;
}) {
  const router = useRouter();

  return (
    <select
      value={current.kind === "pattern" ? `pattern:${pattern.slug}` : `problem:${current.slug}`}
      onChange={(event) => {
        const [kind, slug] = event.target.value.split(":");
        router.push(kind === "pattern" ? `/patterns/${slug}` : `/problems/${slug}`);
      }}
      className="h-7 max-w-56 border border-border bg-background px-2 text-xs font-medium text-foreground outline-none focus:ring-1 focus:ring-ring"
      aria-label="Switch slide"
    >
      <option value={`pattern:${pattern.slug}`}>Pattern overview</option>
      {problems.map((problem) => (
        <option key={problem.slug} value={`problem:${problem.slug}`}>
          #{problem.number} · {problem.title}
        </option>
      ))}
    </select>
  );
}

function CommentedCode({ content }: { content: SlideContent }) {
  const lines = content.template.code.split("\n");

  return (
    <SlidePanel title="Code" eyebrow="comments are the thought process" className="flex flex-col">
      {content.kind === "problem" && content.caveat ? (
        <p className="mb-2 border-l-2 border-yellow pl-2 text-[0.62rem] leading-snug text-yellow">
          {content.caveat}
        </p>
      ) : null}
      <ol className="min-h-0 flex-1 overflow-auto bg-crust/70 py-2 font-mono text-[0.6rem] leading-[1.42]">
        {lines.map((line, index) => {
          const comment = line.trim().startsWith("#");
          return (
            <li key={`${index}-${line}`} className="grid grid-cols-[1.8rem_1fr] px-2">
              <span className="select-none text-right text-overlay0">{index + 1}</span>
              <code
                className={cn(
                  "pl-2 text-subtext1",
                  comment ? "whitespace-pre-wrap font-semibold text-green" : "whitespace-pre",
                )}
              >
                {line || " "}
              </code>
            </li>
          );
        })}
      </ol>
    </SlidePanel>
  );
}

function ComplexityAndTwists({ content }: { content: SlideContent }) {
  return (
    <SlidePanel title="Complexity + interview twists" eyebrow="state the proof, not only the bound">
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="border border-green/25 bg-green/7 p-2">
          <strong className="font-mono text-base text-green">Time {content.complexity.time}</strong>
          <p className="mt-1 text-[0.62rem] leading-snug text-subtext1">{content.complexity.why}</p>
        </div>
        <div className="border border-lavender/25 bg-lavender/7 p-2">
          <strong className="font-mono text-base text-lavender">
            Space {content.complexity.space}
          </strong>
          <p className="mt-1 text-[0.62rem] leading-snug text-subtext1">
            {content.complexity.spaceWhy}
          </p>
        </div>
      </div>

      <div className="mt-2 grid gap-1.5 lg:grid-cols-3">
        {content.interviewQuestions.map((item) => (
          <div key={item.question} className="bg-surface0/55 p-2">
            <p className="text-[0.64rem] font-bold leading-snug text-text">{item.question}</p>
            <p className="mt-1 text-[0.59rem] leading-snug text-subtext0">{item.answer}</p>
          </div>
        ))}
      </div>
    </SlidePanel>
  );
}

function Notes({ content }: { content: SlideContent }) {
  const approaches = [
    ["Brute force", content.approaches.bruteForce],
    ["Better", content.approaches.better],
    ["Best fit", content.approaches.optimal],
  ] as const;

  return (
    <SlidePanel title="Interviewer notes" eyebrow="scan once before speaking">
      <div className="grid gap-1.5 md:grid-cols-3">
        {approaches.map(([label, approach], index) => (
          <div
            key={label}
            className={cn(
              "border-l-2 bg-surface0/45 p-2",
              index === 0 && "border-red",
              index === 1 && "border-yellow",
              index === 2 && "border-green",
            )}
          >
            <div className="flex justify-between gap-2">
              <strong className="text-[0.66rem] text-text">{label}</strong>
              <span className="font-mono text-[0.58rem] text-subtext0">
                {approach.time} · {approach.space}
              </span>
            </div>
            <p className="mt-1 text-[0.59rem] leading-snug text-subtext0">{approach.idea}</p>
          </div>
        ))}
      </div>

      <div className="mt-2 grid gap-2 md:grid-cols-2">
        <div>
          <h3 className="text-[0.63rem] font-bold uppercase tracking-wider text-blue">
            Why this pattern
          </h3>
          <ol className="mt-1 space-y-0.5">
            {content.approaches.hints.map((hint, index) => (
              <li key={hint} className="text-[0.59rem] leading-snug text-subtext1">
                <span className="mr-1 font-mono text-blue">{index + 1}.</span>
                {hint}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="text-[0.63rem] font-bold uppercase tracking-wider text-mauve">
            Why not the others
          </h3>
          <div className="mt-1 space-y-0.5">
            {content.approaches.alternatives.map((alternative) => (
              <p key={alternative.name} className="text-[0.59rem] leading-snug text-subtext1">
                <strong className="text-mauve">{alternative.name}:</strong> {alternative.verdict}
              </p>
            ))}
          </div>
        </div>
      </div>
    </SlidePanel>
  );
}

export function SlideDeck({
  content,
  pattern,
  problems,
}: {
  content: SlideContent;
  pattern: PatternContent;
  problems: ProblemContent[];
}) {
  const isProblem = content.kind === "problem";

  return (
    <main className="slide-screen flex w-full flex-1 flex-col">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-card/70 px-3 py-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-mauve">
            <Link href={`/patterns/${pattern.slug}`}>{pattern.title}</Link>
            {isProblem ? <span className="text-subtext0">/ #{content.number}</span> : null}
            {isProblem ? <Badge variant="outline">{content.difficulty}</Badge> : <Badge>Pattern</Badge>}
          </div>
          <h1 className="truncate text-lg font-bold tracking-tight text-text">{content.title}</h1>
        </div>
        <div className="flex items-center gap-1">
          <ProblemSwitcher pattern={pattern} problems={problems} current={content} />
          <RevisionControls slug={content.slug} />
        </div>
      </header>

      <div className="grid min-h-0 flex-1 lg:grid-cols-[1.12fr_0.88fr] lg:grid-rows-[minmax(24rem,1.05fr)_minmax(20rem,0.95fr)]">
        <WalkthroughCard caption={content.walkthrough.caption} steps={content.walkthrough.steps} />
        <CommentedCode content={content} />
        <Notes content={content} />
        <ComplexityAndTwists content={content} />
      </div>
    </main>
  );
}
