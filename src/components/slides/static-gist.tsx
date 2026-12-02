import { Fragment } from "react";
import type { GistNode as GistContentNode, SlideContent } from "@/lib/content/schema";
import { cn } from "@/lib/utils";
import { SlidePanel } from "./slide-panel";

type GistNode = {
  step: GistContentNode;
  sourceIndex: number;
};

function selectGistNodes(steps: GistContentNode[]): GistNode[] {
  if (steps.length <= 3) {
    return steps.map((step, sourceIndex) => ({ step, sourceIndex }));
  }

  const middle = Math.floor((steps.length - 1) / 2);
  return [
    { step: steps[0], sourceIndex: 0 },
    { step: steps[middle], sourceIndex: middle },
    { step: steps.at(-1)!, sourceIndex: steps.length - 1 },
  ];
}

function getArrowLabel(
  steps: GistContentNode[],
  fromIndex: number,
  toIndex: number,
) {
  return steps
    .slice(fromIndex + 1, toIndex + 1)
    .map((step) => step.label)
    .join(" · ");
}

function ArrayNode({ step }: { step: GistContentNode }) {
  const compact = step.array.length > 5;

  return (
    <li className="min-w-max">
      <p className="mb-1 text-[0.62rem] font-semibold">{step.label}</p>
      <div className="flex gap-1" aria-label={`Array state: ${step.array.join(", ")}`}>
        {step.array.map((value, index) => {
          const active = step.activeIndices.includes(index);
          const placed = step.placedIndices.includes(index);
          return (
            <div key={index} className="text-center">
              <span
                className={cn(
                  "grid place-items-center rounded-md border font-mono font-semibold",
                  compact ? "size-6 text-[0.68rem]" : "size-9 text-sm",
                  active && "border-primary bg-primary/15 text-primary",
                  placed && !active && "border-border bg-muted text-foreground",
                  !active && !placed && "border-border/70 bg-background",
                )}
              >
                {value}
              </span>
              <span className="mt-0.5 block font-mono text-[0.5rem] text-muted-foreground">
                {index}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-1 max-w-56 text-[0.56rem] leading-snug text-muted-foreground">
        {step.note ?? step.description}
      </p>
    </li>
  );
}

export function StaticGist({ content }: { content: SlideContent }) {
  const nodes = selectGistNodes(content.gist.nodes);
  const result =
    content.gist.nodes.at(-1)?.note ??
    content.finalScan.join(" ");

  return (
    <SlidePanel
      title={content.kind === "problem" ? `#${content.number} · ${content.title}` : content.title}
      action={content.kind === "problem" ? (
        <a
          href={content.leetcodeUrl}
          target="_blank"
          rel="noreferrer"
          className="text-[0.62rem] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Open in LeetCode ↗
        </a>
      ) : null}
    >
      <figure className="flex min-h-0 flex-1 flex-col justify-center">
        <figcaption className="text-xs text-muted-foreground">
          {content.gist.caption}
        </figcaption>

        <ol className="mt-4 flex items-center gap-2 overflow-x-auto pb-2">
          {nodes.map((node, index) => (
            <Fragment key={node.step.id}>
              <ArrayNode step={node.step} />
              {index < nodes.length - 1 ? (
                <li className="max-w-24 shrink-0 text-center" aria-label={`Then ${getArrowLabel(
                  content.gist.nodes,
                  node.sourceIndex,
                  nodes[index + 1].sourceIndex,
                )}`}>
                  <span className="block text-lg text-primary" aria-hidden="true">→</span>
                  <span className="text-[0.52rem] leading-tight text-muted-foreground">
                    {getArrowLabel(
                      content.gist.nodes,
                      node.sourceIndex,
                      nodes[index + 1].sourceIndex,
                    )}
                  </span>
                </li>
              ) : null}
            </Fragment>
          ))}
        </ol>

        <p className="mt-3 text-sm font-semibold">
          Result <span className="text-primary">→</span>{" "}
          <span className="font-normal text-muted-foreground">{result}</span>
        </p>
      </figure>
    </SlidePanel>
  );
}
