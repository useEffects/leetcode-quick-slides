"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Braces,
  CheckCircle2,
  Clock3,
  Route,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { PatternContent, ProblemContent, SlideContent } from "@/lib/content/schema";
import { useMediaQuery } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";
import { MappingFlow } from "./mapping-flow";
import { MathBlock } from "./math-block";
import { RevisionControls } from "./revision-controls";
import { SlidePanel } from "./slide-panel";
import { TemplateFlow } from "./template-flow";
import { WalkthroughCard } from "./walkthrough-card";

function CompactList({
  items,
  ordered = false,
  accent = false,
}: {
  items: string[];
  ordered?: boolean;
  accent?: boolean;
}) {
  return (
    <ol className="space-y-1.5">
      {items.map((item, index) => (
        <li key={item} className="flex gap-2 text-[0.7rem] leading-snug text-subtext1">
          <span
            className={cn(
              "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full font-mono text-[0.55rem] font-bold",
              accent ? "bg-mauve/15 text-mauve" : "bg-surface1 text-subtext0",
            )}
          >
            {ordered ? index + 1 : "•"}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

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

function TemplateCode({ content }: { content: SlideContent }) {
  const lines = content.template.code.split("\n");
  return (
    <SlidePanel title="Annotated template" eyebrow="follow the arrows" className="flex min-h-0 flex-col">
      <TemplateFlow />
      <ol className="mt-2 min-h-0 flex-1 overflow-auto rounded-lg bg-crust/85 py-2 font-mono text-[0.58rem] leading-[1.38]">
        {lines.map((line, index) => {
          const comment = line.trim().startsWith("#");
          return (
            <li key={`${index}-${line}`} className="grid grid-cols-[1.75rem_1fr] px-2">
              <span className="select-none text-right text-overlay0">{index + 1}</span>
              <code className={cn("whitespace-pre pl-2 text-subtext1", comment && "text-green")}>
                {line || " "}
              </code>
            </li>
          );
        })}
      </ol>
      <div className="mt-2 grid grid-cols-2 gap-1">
        {content.template.rules.map((rule) => (
          <span
            key={rule}
            className="rounded-md border border-teal/25 bg-teal/8 px-1.5 py-0.5 text-[0.55rem] font-medium leading-tight text-teal"
          >
            {rule}
          </span>
        ))}
        {content.pitfalls.map((pitfall) => (
          <span
            key={pitfall}
            className="rounded-md border border-red/20 bg-red/8 px-1.5 py-0.5 text-[0.55rem] font-medium leading-tight text-red"
          >
            Don&apos;t: {pitfall}
          </span>
        ))}
      </div>
    </SlidePanel>
  );
}

function InterviewPanel({ content }: { content: SlideContent }) {
  return (
    <SlidePanel title="Interviewer asks" eyebrow="answer in one breath">
      <div className="space-y-1.5">
        {content.interviewQuestions.map((item) => (
          <div key={item.question} className="grid grid-cols-[auto_1fr] gap-1.5 text-[0.62rem] leading-snug">
            <span className="font-bold text-yellow">Q</span>
            <div>
              <strong className="text-text">{item.question}</strong>
              <p className="text-subtext0">{item.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </SlidePanel>
  );
}

type MobileTab = "core" | "visual" | "template";

function MobileSlide({
  content,
  activeTab,
}: {
  content: SlideContent;
  activeTab: MobileTab;
}) {
  if (activeTab === "visual") {
    return (
      <div className="grid gap-2.5 lg:hidden">
        <WalkthroughCard caption={content.walkthrough.caption} steps={content.walkthrough.steps} />
        <SlidePanel title="Apply → answer">
          <div className="grid grid-cols-2 gap-3">
            <CompactList items={content.apply} ordered />
            <CompactList items={content.finalScan} />
          </div>
        </SlidePanel>
      </div>
    );
  }

  if (activeTab === "template") {
    return (
      <div className="grid gap-2.5 lg:hidden">
        <TemplateCode content={content} />
        <InterviewPanel content={content} />
        <SlidePanel title="Why the cost holds">
          <div className="flex items-start gap-3">
            <div className="shrink-0 rounded-lg bg-green/10 px-3 py-2 font-mono text-lg font-bold text-green">
              {content.complexity.time}
            </div>
            <p className="text-xs leading-snug text-subtext1">
              {content.complexity.why}
            </p>
          </div>
        </SlidePanel>
      </div>
    );
  }

  return (
    <div className="grid gap-2.5 lg:hidden">
      <SlidePanel title="Core idea" eyebrow="recognize → place → scan">
        <p className="text-sm font-semibold leading-snug text-text">{content.question}</p>
        <div className="mt-3">
          <CompactList items={content.target} ordered accent />
        </div>
        <div className="mt-3 flex flex-wrap gap-1">
          {content.signals.map((signal) => (
            <span
              key={signal}
              className="rounded-md border border-blue/25 bg-blue/8 px-1.5 py-0.5 text-[0.6rem] text-blue"
            >
              {signal}
            </span>
          ))}
        </div>
      </SlidePanel>
      <SlidePanel title="Invariant" eyebrow="the one fact to keep">
        <p className="text-xs leading-snug text-subtext1">{content.invariant.statement}</p>
        <div className="my-1 text-center text-sm text-mauve">
          <MathBlock math={content.invariant.formula} />
        </div>
        <div className="grid grid-cols-3 gap-1">
          {content.invariant.mapping.map((item) => (
            <div key={item.label} className="rounded-lg bg-surface0/70 p-2 text-center">
              <div className="text-[0.58rem] font-bold uppercase tracking-wide text-mauve">
                {item.label}
              </div>
              <div className="mt-1 font-mono text-[0.62rem] text-subtext1">{item.value}</div>
            </div>
          ))}
        </div>
      </SlidePanel>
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
  const [mobileTab, setMobileTab] = useState<MobileTab>("visual");
  const isCompact = useMediaQuery("(max-width: 1023px)");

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

      {isProblem && content.caveat ? (
        <div className="flex shrink-0 items-start gap-2 rounded-lg border border-yellow/35 bg-yellow/8 px-3 py-1.5 text-[0.68rem] leading-snug text-yellow">
          <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span>{content.caveat}</span>
        </div>
      ) : null}

      {isCompact ? (
        <>
          <div className="grid grid-cols-3 gap-1 rounded-xl border border-border/70 bg-card/70 p-1">
            {(["core", "visual", "template"] as MobileTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setMobileTab(tab)}
                className={cn(
                  "rounded-lg px-2 py-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] transition",
                  mobileTab === tab ? "bg-mauve text-crust" : "text-subtext0 hover:bg-surface0",
                )}
                aria-pressed={mobileTab === tab}
              >
                {tab === "visual" ? "Walkthrough" : tab}
              </button>
            ))}
          </div>
          <MobileSlide content={content} activeTab={mobileTab} />
        </>
      ) : (
        <>
      <div className="slide-main-grid grid min-h-0 flex-1 gap-2.5 lg:grid-cols-[0.86fr_1.42fr_1.08fr]">
        <div className="grid min-h-0 gap-2.5 lg:grid-rows-[auto_1fr_auto]">
          <SlidePanel title="Question" eyebrow="recognize">
            <p className="text-sm font-semibold leading-snug text-text">{content.question}</p>
          </SlidePanel>

          <SlidePanel title="Target transformation" eyebrow="make this true">
            <CompactList items={content.target} ordered accent />
          </SlidePanel>

          <SlidePanel title="Use when" eyebrow={`${content.signals.length} signals`}>
            <div className="flex flex-wrap gap-1.5">
              {content.signals.map((signal) => (
                <span
                  key={signal}
                  className="rounded-md border border-blue/25 bg-blue/8 px-2 py-1 text-[0.62rem] leading-tight text-blue"
                >
                  {signal}
                </span>
              ))}
            </div>
          </SlidePanel>
        </div>

        <WalkthroughCard
          caption={content.walkthrough.caption}
          steps={content.walkthrough.steps}
        />

        <div className="grid min-h-0 gap-2.5 lg:grid-rows-[minmax(13rem,0.9fr)_minmax(15rem,1.1fr)]">
          <SlidePanel title="Invariant + mapping" eyebrow="why it works" className="flex min-h-0 flex-col">
            <p className="text-[0.7rem] leading-snug text-subtext1">{content.invariant.statement}</p>
            <div className="my-1 overflow-x-auto text-center text-sm text-mauve">
              <MathBlock math={content.invariant.formula} />
            </div>
            <MappingFlow mapping={content.invariant.mapping} />
          </SlidePanel>
          <TemplateCode content={content} />
        </div>
      </div>

      <div className="slide-footer-grid grid shrink-0 gap-2.5 lg:grid-cols-[1.2fr_1fr_0.72fr]">
        <SlidePanel title="Apply → derive" eyebrow="placement then scan">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="mb-1 flex items-center gap-1 text-[0.63rem] font-bold text-green">
                <Route className="size-3" /> Apply template
              </div>
              <CompactList items={content.apply} ordered />
            </div>
            <div>
              <div className="mb-1 flex items-center gap-1 text-[0.63rem] font-bold text-sapphire">
                <ScanSearch className="size-3" /> Read result
              </div>
              <CompactList items={content.finalScan} />
            </div>
          </div>
        </SlidePanel>

        <InterviewPanel content={content} />

        <SlidePanel title="Cost" eyebrow="amortized">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-green/8 p-2">
              <Clock3 className="mb-1 size-3.5 text-green" />
              <div className="font-mono text-sm font-bold text-green">{content.complexity.time}</div>
              <div className="text-[0.58rem] text-subtext0">time</div>
            </div>
            <div className="rounded-lg bg-lavender/8 p-2">
              <Braces className="mb-1 size-3.5 text-lavender" />
              <div className="font-mono text-sm font-bold text-lavender">{content.complexity.space}</div>
              <div className="text-[0.58rem] text-subtext0">space</div>
            </div>
          </div>
          <p className="mt-1.5 flex gap-1 text-[0.6rem] leading-snug text-subtext0">
            <Sparkles className="mt-0.5 size-3 shrink-0 text-yellow" />
            {content.complexity.why}
          </p>
        </SlidePanel>
      </div>
        </>
      )}

      <p className="sr-only">
        <CheckCircle2 /> Slide content complete.
      </p>
    </main>
  );
}
