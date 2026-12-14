"use client";

import { Fragment, useEffect, useId, useRef } from "react";
import rough from "roughjs";
import { cn } from "@/lib/utils";

function hashSeed(value: string) {
  let hash = 0;
  for (const character of value) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return hash || 1;
}

function splitHighlightParts(text: string) {
  const parts: Array<{ text: string; highlighted: boolean }> = [];
  let cursor = 0;

  while (cursor < text.length) {
    const start = text.indexOf("[[", cursor);
    if (start === -1) {
      parts.push({ text: text.slice(cursor), highlighted: false });
      break;
    }

    if (start > cursor) {
      parts.push({ text: text.slice(cursor, start), highlighted: false });
    }

    let runStart = start + 2;
    while (runStart < text.length - 1) {
      if (text[runStart] === "]" && text[runStart + 1] === "]") {
        let runEnd = runStart + 2;
        while (text[runEnd] === "]") runEnd += 1;
        const closeStart = runEnd - 2;
        parts.push({
          text: text.slice(start + 2, closeStart),
          highlighted: true,
        });
        cursor = runEnd;
        break;
      }
      runStart += 1;
    }

    if (cursor <= start) {
      parts.push({ text: text.slice(start), highlighted: false });
      break;
    }
  }

  return parts;
}

function PlainHelperText({ text, keyPrefix }: { text: string; keyPrefix: number }) {
  const parts = text.split(
    /(→|\b(?:candidate\d*|count\d*|correct_index|slow|fast|Answer)\b|slot\s+\d+|nums(?:\[[^\]]+\])?)/gi,
  );

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;

    if (part === "→") {
      return (
        <span key={key} className="px-0.5 font-semibold text-primary">
          {part}
        </span>
      );
    }

    if (
      /^(?:candidate\d*|count\d*|correct_index|slow|fast|Answer|slot\s+\d+|nums(?:\[[^\]]+\])?)$/i.test(
        part,
      )
    ) {
      return (
        <code key={key} className="font-mono font-semibold text-foreground">
          {part}
        </code>
      );
    }

    return part;
  });
}

function InlineHelperText({ text }: { text: string }) {
  const parts = splitHighlightParts(text);

  return parts.map((part, index) => {
    if (part.highlighted) {
      return (
        <strong
          key={index}
          className="rounded-sm bg-primary/12 px-1 font-semibold text-primary"
        >
          {part.text}
        </strong>
      );
    }

    return <PlainHelperText key={index} text={part.text} keyPrefix={index} />;
  });
}

export function HelperText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const clauses = text.split(/\s*(?:·|;)\s*/).filter(Boolean);

  return (
    <span
      className={cn(
        "inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
        className,
      )}
    >
      {clauses.map((clause, index) => (
        <Fragment key={`${index}-${clause}`}>
          {index > 0 ? (
            <span className="text-primary/70" aria-hidden="true">
              ·
            </span>
          ) : null}
          <span className="inline-flex flex-wrap items-center gap-x-0.5">
            <InlineHelperText text={clause} />
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function RoughArray({
  values,
  activeIndices = [],
  placedIndices = [],
  label,
}: {
  values: Array<number | string>;
  activeIndices?: number[];
  placedIndices?: number[];
  label: string;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const id = useId();
  const compact = values.length > 5;
  const cellHeight = compact ? 26 : 34;
  const longestValue = Math.max(...values.map((value) => String(value).length));
  const cellWidth =
    longestValue > 3
      ? Math.min(78, Math.max(cellHeight, 12 + longestValue * 7))
      : cellHeight;
  const gap = 6;
  const totalWidth = values.length * cellWidth + (values.length - 1) * gap;
  const totalHeight = cellHeight + 16;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.replaceChildren();

    const styles = getComputedStyle(svg);
    const primary = styles.getPropertyValue("--primary").trim();
    const border = styles.getPropertyValue("--border").trim();
    const muted = styles.getPropertyValue("--muted").trim();
    const draw = rough.svg(svg);
    const baseSeed = hashSeed(id);

    values.forEach((_, index) => {
      const active = activeIndices.includes(index);
      const placed = placedIndices.includes(index);
      const x = index * (cellWidth + gap) + 1;
      const rectangle = draw.rectangle(x, 1, cellWidth - 2, cellHeight - 2, {
        seed: baseSeed + index,
        roughness: active ? 1.8 : 1.25,
        bowing: 1.2,
        stroke: active ? primary : border,
        strokeWidth: active ? 1.6 : 1,
        fill: active ? primary : placed ? muted : undefined,
        fillStyle: active ? "hachure" : "solid",
        hachureGap: 5,
      });
      svg.appendChild(rectangle);
    });
  }, [activeIndices, cellHeight, cellWidth, gap, id, placedIndices, values]);

  return (
    <div
      className="relative shrink-0"
      style={{ width: totalWidth, height: totalHeight }}
      aria-label={label}
    >
      <svg
        ref={svgRef}
        className="absolute inset-0 size-full"
        viewBox={`0 0 ${totalWidth} ${totalHeight}`}
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 flex" style={{ gap }}>
        {values.map((value, index) => (
          <div
            key={index}
            className="text-center"
            style={{ width: cellWidth }}
          >
            <span
              className={cn(
                "grid font-mono font-semibold",
                compact ? "text-[0.68rem]" : "text-sm",
                activeIndices.includes(index) && "text-primary",
              )}
              style={{ width: cellWidth, height: cellHeight }}
            >
              <span className="place-self-center">{value}</span>
            </span>
            <span className="block font-mono text-[0.5rem] text-muted-foreground">
              {index}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RoughArrow({ label }: { label: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const id = useId();

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.replaceChildren();

    const primary = getComputedStyle(svg).getPropertyValue("--primary").trim();
    const draw = rough.svg(svg);
    const options = {
      seed: hashSeed(id),
      roughness: 2,
      bowing: 1.8,
      stroke: primary,
      strokeWidth: 1.6,
    };

    svg.appendChild(draw.line(18, 2, 18, 29, options));
    svg.appendChild(draw.line(18, 29, 12, 22, { ...options, seed: options.seed + 1 }));
    svg.appendChild(draw.line(18, 29, 24, 22, { ...options, seed: options.seed + 2 }));
  }, [id]);

  return (
    <div className="flex items-center justify-center gap-3 py-1.5">
      <svg
        ref={svgRef}
        className="h-8 w-9 shrink-0"
        viewBox="0 0 36 32"
        aria-hidden="true"
      />
      <p className="max-w-xl text-[0.62rem] leading-relaxed text-foreground/80">
        <HelperText text={label} />
      </p>
    </div>
  );
}
