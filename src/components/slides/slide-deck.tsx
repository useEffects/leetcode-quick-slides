"use client";

import type { CSSProperties } from "react";
import type { SlideContent } from "@/lib/content/schema";
import type { HighlightedLine, HighlightedToken } from "@/lib/highlight";
import { cn } from "@/lib/utils";
import { SlidePanel } from "./slide-panel";
import { WalkthroughCard } from "./walkthrough-card";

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
    <SlidePanel title="Code" className="flex flex-col">
      {content.kind === "problem" && content.caveat ? (
        <p className="mb-2 bg-muted/25 px-2 py-1 text-[0.62rem] leading-snug text-muted-foreground">
          {content.caveat}
        </p>
      ) : null}
      <ol
        className="code-surface min-h-0 flex-1 overflow-auto bg-muted/40 py-2 text-[0.6rem] leading-[1.42]"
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
                className="min-w-0 whitespace-pre pl-2"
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
    </SlidePanel>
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
      <div className="grid gap-x-5 gap-y-3 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="text-[0.62rem] font-semibold uppercase tracking-wider">
            Approaches
          </h3>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {approaches.map(([label, approach], index) => (
              <div key={label} className={cn(index === 2 && "text-foreground")}>
                <div className="flex justify-between gap-2">
                  <strong className="text-[0.64rem]">{label}</strong>
                  <span className="font-mono text-[0.56rem] text-muted-foreground">
                    {approach.time} · {approach.space}
                  </span>
                </div>
                <p className="text-[0.58rem] leading-snug text-muted-foreground">
                  {approach.idea}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <h3 className="text-[0.62rem] font-semibold uppercase tracking-wider">
            Recognition
          </h3>
          <ol className="mt-1.5 space-y-0.5">
            {content.approaches.hints.map((hint, index) => (
              <li key={hint} className="text-[0.58rem] leading-snug text-muted-foreground">
                <span className="mr-1 font-mono text-foreground">{index + 1}.</span>
                {hint}
              </li>
            ))}
          </ol>

          <h3 className="mt-2 text-[0.62rem] font-semibold uppercase tracking-wider">
            Alternatives
          </h3>
          <div className="mt-1 space-y-0.5">
            {content.approaches.alternatives.map((alternative) => (
              <p key={alternative.name} className="text-[0.58rem] leading-snug text-muted-foreground">
                <strong className="text-foreground">{alternative.name}:</strong>{" "}
                {alternative.verdict}
              </p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <h3 className="text-[0.62rem] font-semibold uppercase tracking-wider">
            Cost
          </h3>
          <div className="mt-1.5 grid grid-cols-2 gap-3">
            <div>
              <strong className="font-mono text-sm">Time {content.complexity.time}</strong>
              <p className="text-[0.58rem] leading-snug text-muted-foreground">
                {content.complexity.why}
              </p>
            </div>
            <div>
              <strong className="font-mono text-sm">Space {content.complexity.space}</strong>
              <p className="text-[0.58rem] leading-snug text-muted-foreground">
                {content.complexity.spaceWhy}
              </p>
            </div>
          </div>

          <h3 className="mt-2 text-[0.62rem] font-semibold uppercase tracking-wider">
            Twists
          </h3>
          <div className="mt-1 grid gap-x-3 gap-y-1 sm:grid-cols-2">
            {content.interviewQuestions.map((item) => (
              <div key={item.question}>
                <p className="text-[0.59rem] font-semibold leading-snug">{item.question}</p>
                <p className="text-[0.56rem] leading-snug text-muted-foreground">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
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
    <main className="slide-screen flex w-full flex-1 flex-col">
      <div className="grid min-h-0 flex-1 gap-1 lg:grid-cols-[1.12fr_0.88fr] lg:grid-rows-[minmax(28rem,1fr)_minmax(14rem,0.45fr)]">
        <WalkthroughCard
          title={content.kind === "problem" ? `#${content.number} · ${content.title}` : content.title}
          caption={content.walkthrough.caption}
          steps={content.walkthrough.steps}
        />
        <CommentedCode content={content} highlightedCode={highlightedCode} />
        <RevisionNotes content={content} />
      </div>
    </main>
  );
}
