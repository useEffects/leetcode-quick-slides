"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { SlideNavigation } from "@/lib/content/navigation";
import type { SlideContent } from "@/lib/content/schema";
import type { HighlightedLine, HighlightedToken } from "@/lib/highlight";
import { cn } from "@/lib/utils";
import { SlidePanel } from "./slide-panel";
import { StaticGist } from "./static-gist";

type TokenStyle = CSSProperties & {
  "--shiki-light": string;
  "--shiki-dark": string;
};

const CODE_FONT_FAMILY =
  '"Cascadia Code Variable", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

function getTokenStyle(token: HighlightedToken): TokenStyle {
  const fontStyle = token.dark.fontStyle ?? token.light.fontStyle ?? 0;
  return {
    "--shiki-light": token.light.color ?? "var(--foreground)",
    "--shiki-dark": token.dark.color ?? "var(--foreground)",
    fontFamily: "inherit",
    fontStyle: "normal",
    fontVariantLigatures: "inherit",
    fontFeatureSettings: "inherit",
    fontWeight: fontStyle & 2 ? 700 : undefined,
    textDecoration: fontStyle & 4 ? "underline" : undefined,
  };
}

function CommentedCode({
  content,
  highlightedCode,
}: {
  content: SlideContent;
  highlightedCode: HighlightedLine[];
}) {
  const dense = highlightedCode.length > 26;

  return (
    <section className="flex min-h-0 flex-col overflow-hidden px-2 py-1" aria-label="Code">
      {content.kind === "problem" && content.caveat ? (
        <p className="mb-2 bg-muted/25 px-2 py-1 text-[0.62rem] leading-snug text-muted-foreground">
          {content.caveat}
        </p>
      ) : null}
      <ol
        className={cn(
          "code-surface flex min-h-0 flex-1 flex-col justify-center overflow-hidden py-1",
          dense
            ? "text-[0.5rem] leading-[1.22]"
            : "text-[0.57rem] leading-[1.34]",
        )}
        style={{
          fontFamily: CODE_FONT_FAMILY,
          fontStyle: "normal",
          fontVariantLigatures: "common-ligatures contextual discretionary-ligatures",
          fontVariantNumeric: "tabular-nums",
          fontFeatureSettings: '"liga" 1, "calt" 1, "dlig" 1',
        }}
      >
        {highlightedCode.map((line, index) => (
            <li key={index} className="grid grid-cols-[1.8rem_1fr] px-2">
              <span
                className="select-none text-right text-muted-foreground"
                style={{ fontFamily: "inherit" }}
              >
                {index + 1}
              </span>
              <code
                className="min-w-0 whitespace-pre-wrap break-words pl-2"
                style={{
                  fontFamily: "inherit",
                  fontStyle: "normal",
                  fontVariantLigatures: "inherit",
                  fontFeatureSettings: "inherit",
                }}
              >
                {line.length === 0 ? "\u00a0" : line.map((token, tokenIndex) => (
                  <span
                    key={`${tokenIndex}-${token.content}`}
                    className="shiki-token"
                    style={getTokenStyle(token)}
                  >
                    {token.content}
                  </span>
                ))}
              </code>
            </li>
          ))}
      </ol>
    </section>
  );
}

function RevisionColumn({ children }: { children: ReactNode }) {
  return <div className="grid content-start gap-3">{children}</div>;
}

function RevisionGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-1.5">
      <h3 className="text-[0.62rem] font-semibold uppercase tracking-wider">
        {title}
      </h3>
      <div className="grid gap-1.5">{children}</div>
    </section>
  );
}

function RevisionItem({
  label,
  meta,
  children,
}: {
  label: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-0.5">
      <div className="flex items-start justify-between gap-2">
        <strong className="text-[0.6rem] leading-snug">{label}</strong>
        {meta ? (
          <span className="shrink-0 font-mono text-[0.56rem] text-muted-foreground">
            {meta}
          </span>
        ) : null}
      </div>
      <p className="text-[0.58rem] leading-snug text-muted-foreground">
        {children}
      </p>
    </div>
  );
}

function RevisionNotes({ content }: { content: SlideContent }) {
  const approaches = [
    ["Brute force", content.approaches.bruteForce],
    ["Better", content.approaches.better],
    ["Best fit", content.approaches.optimal],
  ] as const;

  return (
    <SlidePanel title="Revision notes" className="slide-notes">
      <div className="revision-grid">
        <RevisionColumn>
          <RevisionGroup title="Approaches">
            {approaches.map(([label, approach]) => (
              <RevisionItem
                key={label}
                label={label}
                meta={`${approach.time} · ${approach.space}`}
              >
                {approach.idea}
              </RevisionItem>
            ))}
          </RevisionGroup>
        </RevisionColumn>

        <RevisionColumn>
          <RevisionGroup title="Signals">
            {content.approaches.hints.slice(0, 2).map((hint, index) => (
              <RevisionItem key={hint} label={`${index + 1}.`}>
                {hint}
              </RevisionItem>
            ))}
          </RevisionGroup>
          <RevisionGroup title="Tradeoffs">
            {content.approaches.alternatives.slice(0, 2).map((alternative) => (
              <RevisionItem key={alternative.name} label={alternative.name}>
                {alternative.verdict}
              </RevisionItem>
            ))}
          </RevisionGroup>
        </RevisionColumn>

        <RevisionColumn>
          <RevisionGroup title="Cost">
            <RevisionItem label={`Time ${content.complexity.time}`}>
              {content.complexity.why}
            </RevisionItem>
            <RevisionItem label={`Space ${content.complexity.space}`}>
              {content.complexity.spaceWhy}
            </RevisionItem>
          </RevisionGroup>
          <RevisionGroup title="Interview">
            {content.interviewQuestions.slice(0, 2).map((item) => (
              <RevisionItem key={item.question} label={item.question}>
                {item.answer}
              </RevisionItem>
            ))}
          </RevisionGroup>
        </RevisionColumn>
      </div>
    </SlidePanel>
  );
}

function LearningNavigation({
  navigation,
}: {
  navigation: SlideNavigation;
}) {
  return (
    <nav
      className="mb-1 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1"
      aria-label="Learning sequence"
    >
      <div className="min-w-0">
        {navigation.previous ? (
          <Link
            href={navigation.previous.href}
            rel="prev"
            className={cn(
              buttonVariants({ variant: "ghost", size: "xs" }),
              "max-w-full justify-start",
            )}
          >
            <ArrowLeft aria-hidden="true" />
            <span className="truncate">Previous: {navigation.previous.title}</span>
          </Link>
        ) : null}
      </div>
      <span className="font-mono text-[0.58rem] text-muted-foreground">
        {navigation.position} of {navigation.total}
      </span>
      <div className="flex min-w-0 justify-end">
        {navigation.next ? (
          <Link
            href={navigation.next.href}
            rel="next"
            className={cn(
              buttonVariants({ variant: "ghost", size: "xs" }),
              "max-w-full justify-end",
            )}
          >
            <span className="truncate">Next: {navigation.next.title}</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </nav>
  );
}

export function SlideDeck({
  content,
  highlightedCode,
  navigation,
}: {
  content: SlideContent;
  highlightedCode: HighlightedLine[];
  navigation: SlideNavigation;
}) {
  return (
    <main className="slide-screen flex w-full flex-1 flex-col p-2">
      <LearningNavigation navigation={navigation} />
      <div className="slide-layout min-h-0 flex-1 gap-2">
        <StaticGist content={content} />
        <CommentedCode content={content} highlightedCode={highlightedCode} />
        <RevisionNotes content={content} />
      </div>
    </main>
  );
}
