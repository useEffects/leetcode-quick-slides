"use client";

import type { CSSProperties, ReactNode } from "react";
import type { SlideContent } from "@/lib/content/schema";
import type { HighlightedLine, HighlightedToken } from "@/lib/highlight";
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

  return (
    <section className="flex min-h-0 flex-col overflow-hidden px-3 py-3" aria-label="Code">
      {content.kind === "problem" && content.caveat ? (
        <p className="mb-2 bg-muted/25 px-2 py-1 text-[0.62rem] leading-snug text-muted-foreground">
          {content.caveat}
        </p>
      ) : null}
      <ol
        className="code-surface min-h-0 flex-1 overflow-y-auto overflow-x-hidden py-2 text-[0.6rem] leading-[1.42]"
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
    <SlidePanel title="Revision notes" className="lg:col-span-2">
      <div className="grid gap-4 lg:grid-cols-3">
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

export function SlideDeck({
  content,
  highlightedCode,
}: {
  content: SlideContent;
  highlightedCode: HighlightedLine[];
}) {
  return (
    <main className="slide-screen flex w-full flex-1 flex-col p-3">
      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[1.12fr_0.88fr] lg:grid-rows-[minmax(28rem,1fr)_minmax(14rem,0.45fr)]">
        <StaticGist content={content} />
        <CommentedCode content={content} highlightedCode={highlightedCode} />
        <RevisionNotes content={content} />
      </div>
    </main>
  );
}
