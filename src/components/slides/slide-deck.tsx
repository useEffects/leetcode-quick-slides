"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Braces,
  Clock3,
  MessageSquareQuote,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PatternContent, ProblemContent, SlideContent } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import { MathBlock } from "./math-block";
import { RevisionControls } from "./revision-controls";
import { SlidePanel } from "./slide-panel";
import { TemplateFlow } from "./template-flow";
import { WalkthroughCard } from "./walkthrough-card";

type SlideTab = "walkthrough" | "approaches" | "thought" | "interview";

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
    <label className="flex items-center gap-2 text-[0.65rem] font-semibold text-muted-foreground">
      <span className="hidden xl:inline">Jump to</span>
      <select
        value={current.kind === "pattern" ? `pattern:${pattern.slug}` : `problem:${current.slug}`}
        onChange={(event) => {
          const [kind, slug] = event.target.value.split(":");
          router.push(kind === "pattern" ? `/patterns/${slug}` : `/problems/${slug}`);
        }}
        className="h-8 max-w-56 rounded-lg border border-border bg-background px-2 text-xs font-medium text-foreground outline-none focus:ring-2 focus:ring-ring/40"
        aria-label="Switch slide"
      >
        <option value={`pattern:${pattern.slug}`}>Pattern overview</option>
        {problems.map((problem) => (
          <option key={problem.slug} value={`problem:${problem.slug}`}>
            #{problem.number} · {problem.title}
          </option>
        ))}
      </select>
    </label>
  );
}

function ThoughtRow({
  number,
  comment,
  children,
}: {
  number: number;
  comment: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[1.6rem_1fr] gap-2 rounded-lg border border-surface1/70 bg-surface0/45 p-2">
      <span className="grid size-6 place-items-center rounded-md bg-mauve/15 font-mono text-[0.62rem] font-bold text-mauve">
        {number}
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[0.62rem] font-semibold text-green">{`// ${comment}`}</p>
        <div className="mt-1 text-[0.68rem] leading-snug text-subtext1">{children}</div>
      </div>
    </div>
  );
}

function ThoughtProcessPanel({ content }: { content: SlideContent }) {
  return (
    <SlidePanel
      title="Thought-process template"
      eyebrow="say this while coding"
      className="flex min-h-0 flex-col"
    >
      {content.kind === "problem" && content.caveat ? (
        <div className="mb-2 flex gap-1.5 rounded-lg border border-yellow/30 bg-yellow/8 p-2 text-[0.62rem] leading-snug text-yellow">
          <AlertTriangle className="mt-0.5 size-3 shrink-0" />
          {content.caveat}
        </div>
      ) : null}

      <TemplateFlow />

      <div className="mt-2 grid min-h-0 gap-1.5 overflow-auto">
        <ThoughtRow number={1} comment="Decide which values can own an index.">
          {content.apply[0]}
        </ThoughtRow>
        <ThoughtRow number={2} comment="Write the value → home mapping before the loop.">
          <div className="text-center text-mauve">
            <MathBlock math={content.invariant.formula} />
          </div>
        </ThoughtRow>
        <ThoughtRow number={3} comment="Swap only when it creates progress.">
          {content.template.rules.join(" ")}
        </ThoughtRow>
        <ThoughtRow number={4} comment="After placement, read the broken home.">
          {content.finalScan.join(" ")}
        </ThoughtRow>
      </div>
    </SlidePanel>
  );
}

function InterviewPanel({ content }: { content: SlideContent }) {
  return (
    <SlidePanel title="Interviewer questions" eyebrow="answer in one breath">
      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
        {content.interviewQuestions.map((item) => (
          <div key={item.question} className="rounded-lg bg-surface0/50 p-2">
            <p className="flex gap-1.5 text-[0.66rem] font-bold leading-snug text-text">
              <MessageSquareQuote className="mt-0.5 size-3 shrink-0 text-yellow" />
              {item.question}
            </p>
            <p className="mt-1 text-[0.62rem] leading-snug text-subtext0">{item.answer}</p>
          </div>
        ))}
      </div>
    </SlidePanel>
  );
}

function ComplexityPanel({ content }: { content: SlideContent }) {
  return (
    <SlidePanel title="Complexity" eyebrow="explain, don't just state">
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-green/25 bg-green/8 p-2.5">
          <div className="flex items-center gap-2">
            <Clock3 className="size-4 text-green" />
            <span className="font-mono text-lg font-bold text-green">
              Time {content.complexity.time}
            </span>
          </div>
          <p className="mt-1.5 text-[0.64rem] leading-snug text-subtext1">
            {content.complexity.why}
          </p>
        </div>
        <div className="rounded-lg border border-lavender/25 bg-lavender/8 p-2.5">
          <div className="flex items-center gap-2">
            <Braces className="size-4 text-lavender" />
            <span className="font-mono text-lg font-bold text-lavender">
              Space {content.complexity.space}
            </span>
          </div>
          <p className="mt-1.5 text-[0.64rem] leading-snug text-subtext1">
            {content.complexity.spaceWhy}
          </p>
        </div>
      </div>
    </SlidePanel>
  );
}

function ApproachCard({
  step,
  title,
  approach,
  tone,
}: {
  step: string;
  title: string;
  approach: { idea: string; time: string; space: string };
  tone: "red" | "yellow" | "green";
}) {
  const toneClass = {
    red: "border-red/25 bg-red/8 text-red",
    yellow: "border-yellow/25 bg-yellow/8 text-yellow",
    green: "border-green/25 bg-green/8 text-green",
  }[tone];

  return (
    <div className={cn("rounded-xl border p-2.5", toneClass)}>
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[0.58rem] font-bold uppercase tracking-[0.16em] opacity-80">
            {step}
          </span>
          <h3 className="text-[0.8rem] font-bold">{title}</h3>
        </div>
        <div className="text-right font-mono text-[0.65rem] font-bold">
          <div>{approach.time}</div>
          <div>{approach.space}</div>
        </div>
      </div>
      <p className="mt-1.5 text-[0.63rem] leading-snug text-subtext1">{approach.idea}</p>
    </div>
  );
}

function ApproachLadderPanel({ content }: { content: SlideContent }) {
  return (
    <SlidePanel title="Approach ladder" eyebrow="baseline → constraint-matched">
      <div className="grid gap-2 md:grid-cols-3">
        <ApproachCard
          step="01"
          title="Brute force"
          approach={content.approaches.bruteForce}
          tone="red"
        />
        <ApproachCard
          step="02"
          title="Better baseline"
          approach={content.approaches.better}
          tone="yellow"
        />
        <ApproachCard
          step="03"
          title="Best fit"
          approach={content.approaches.optimal}
          tone="green"
        />
      </div>

      <div className="mt-2 grid gap-2 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-xl border border-blue/25 bg-blue/8 p-2.5">
          <h3 className="flex items-center gap-1.5 text-xs font-bold text-blue">
            <BrainCircuit className="size-3.5" />
            How do I guess this?
          </h3>
          <ol className="mt-2 space-y-1.5">
            {content.approaches.hints.map((hint, index) => (
              <li key={hint} className="flex gap-2 text-[0.67rem] leading-snug text-subtext1">
                <span className="font-mono font-bold text-blue">{index + 1}.</span>
                {hint}
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-xl border border-surface1 bg-surface0/45 p-2.5">
          <h3 className="text-xs font-bold text-text">Why not the other tools?</h3>
          <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {content.approaches.alternatives.map((alternative) => (
              <div key={alternative.name} className="rounded-lg bg-crust/55 p-1.5">
                <strong className="text-[0.66rem] text-mauve">{alternative.name}</strong>
                <p className="mt-0.5 text-[0.61rem] leading-snug text-subtext0">
                  {alternative.verdict}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlidePanel>
  );
}

function SlideTabs({
  active,
  onChange,
}: {
  active: SlideTab;
  onChange: (tab: SlideTab) => void;
}) {
  const labels: Record<SlideTab, string> = {
    walkthrough: "Walkthrough",
    approaches: "Approaches",
    thought: "Thought process",
    interview: "Q&A + cost",
  };

  return (
    <div className="grid grid-cols-4 gap-1 rounded-xl border border-border/70 bg-card/70 p-1">
      {(Object.keys(labels) as SlideTab[]).map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={cn(
            "rounded-lg px-1 py-2 text-[0.62rem] font-bold uppercase tracking-[0.08em] transition",
            active === tab ? "bg-mauve text-crust" : "text-subtext0 hover:bg-surface0",
          )}
          aria-pressed={active === tab}
        >
          {labels[tab]}
        </button>
      ))}
    </div>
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
  const [activeTab, setActiveTab] = useState<SlideTab>("walkthrough");

  return (
    <main className="slide-screen mx-auto flex w-full max-w-[1800px] flex-1 flex-col gap-2.5 px-2.5 py-2.5 md:px-4">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-card/70 px-3 py-2">
        <div className="min-w-0">
          <div className="mb-0.5 flex flex-wrap items-center gap-1.5">
            <Link
              href={`/patterns/${pattern.slug}`}
              className="text-[0.63rem] font-bold uppercase tracking-[0.14em] text-mauve hover:text-pink"
            >
              {pattern.title}
            </Link>
            {isProblem ? <ArrowRight className="size-3 text-overlay0" aria-hidden="true" /> : null}
            {isProblem ? (
              <span className="font-mono text-[0.63rem] text-subtext0">#{content.number}</span>
            ) : null}
            {isProblem ? <Badge variant="outline">{content.difficulty}</Badge> : <Badge>Pattern</Badge>}
          </div>
          <h1 className="truncate text-lg font-bold tracking-tight text-text md:text-xl">
            {content.title}
          </h1>
        </div>
        <div className="flex items-center justify-end gap-1">
          <div className="hidden sm:block">
            <ProblemSwitcher pattern={pattern} problems={problems} current={content} />
          </div>
          <RevisionControls slug={content.slug} />
        </div>
        <div className="w-full sm:hidden">
          <ProblemSwitcher pattern={pattern} problems={problems} current={content} />
        </div>
      </header>

      <SlideTabs active={activeTab} onChange={setActiveTab} />
      <div className="min-h-0 flex-1 [&>section]:h-full">
        {activeTab === "walkthrough" ? (
          <WalkthroughCard caption={content.walkthrough.caption} steps={content.walkthrough.steps} />
        ) : null}
        {activeTab === "approaches" ? <ApproachLadderPanel content={content} /> : null}
        {activeTab === "thought" ? <ThoughtProcessPanel content={content} /> : null}
        {activeTab === "interview" ? (
          <div className="grid gap-2.5 lg:grid-cols-[1.15fr_0.85fr]">
            <InterviewPanel content={content} />
            <ComplexityPanel content={content} />
          </div>
        ) : null}
      </div>

      <p className="sr-only">
        <BrainCircuit /> Quick revision slide ready.
      </p>
    </main>
  );
}
