import { Fragment } from "react";
import { ExternalLink } from "lucide-react";
import type { GistNode as GistContentNode, SlideContent } from "@/lib/content/schema";
import { RoughArray, RoughArrow } from "./rough-diagram";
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
    .map((step) => step.transition ?? step.label)
    .join(" · ");
}

function getPlainArrowLabel(label: string) {
  return label.replaceAll("[[", "").replaceAll("]]", "");
}

function ArrayNode({ step }: { step: GistContentNode }) {
  return (
    <li>
      <p className="mb-1 text-[0.62rem] font-semibold">{step.label}</p>
      <RoughArray
        values={step.array}
        activeIndices={step.activeIndices}
        placedIndices={step.placedIndices}
        label={`Array state: ${step.array.join(", ")}`}
      />
      <p className="mt-1 max-w-56 text-[0.56rem] leading-snug text-muted-foreground">
        {step.note ?? step.description}
      </p>
    </li>
  );
}

function TimelineGist({ content }: { content: SlideContent }) {
  const nodes = content.gist.nodes;
  const array = nodes[0].array;
  const result = nodes.at(-1)?.note ?? content.finalScan.join(" ");

  return (
    <figure className="flex min-h-0 flex-1 flex-col justify-center">
      <figcaption className="text-xs text-muted-foreground">
        {content.gist.caption}
      </figcaption>

      <div className="mt-3">
        <RoughArray values={array} label={`Input array: ${array.join(", ")}`} />
      </div>

      <div className="mt-3 overflow-x-auto pb-2">
        <ol
          className="grid gap-1.5"
          style={{
            gridTemplateColumns: `repeat(${nodes.length}, minmax(6.5rem, 1fr))`,
            minWidth: `${nodes.length * 6.5}rem`,
          }}
        >
          {nodes.map((node, index) => {
            const i = node.pointers.i;
            const num = node.array[i];
            return (
              <li key={node.id} className="relative bg-muted/30 p-2">
                <p className="font-mono text-[0.5rem] text-muted-foreground">
                  i={i} · num={num}
                </p>
                <p className="mt-0.5 text-[0.6rem] font-semibold leading-tight">
                  {node.label}
                </p>
                {node.variables.before && node.variables.after ? (
                  <p className="mt-1 font-mono text-[0.48rem] leading-tight">
                    <span className="text-muted-foreground">
                      {node.variables.before}
                    </span>
                    <span className="mx-1 text-primary">→</span>
                    <span>{node.variables.after}</span>
                  </p>
                ) : (
                  <dl className="mt-1 space-y-0.5">
                    {Object.entries(node.variables).map(([label, value]) => (
                      <div key={label} className="text-[0.5rem] leading-tight">
                        <dt className="inline text-muted-foreground">{label}: </dt>
                        <dd className="inline font-mono">{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {index < nodes.length - 1 ? (
                  <span
                    className="absolute -right-1.5 top-1/2 z-10 -translate-y-1/2 text-primary"
                    aria-hidden="true"
                  >
                    →
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <p className="mt-2 text-sm font-semibold">
        Result <span className="text-primary">→</span>{" "}
        <span className="font-normal text-muted-foreground">{result}</span>
      </p>
    </figure>
  );
}

export function StaticGist({ content }: { content: SlideContent }) {
  const figure =
    content.gist.layout === "timeline" ? (
      <TimelineGist content={content} />
    ) : (
      <FlowGist content={content} />
    );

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
          Open in LeetCode
          <ExternalLink className="ml-1 inline size-3" aria-hidden="true" />
        </a>
      ) : null}
    >
      {figure}
    </SlidePanel>
  );
}

function FlowGist({ content }: { content: SlideContent }) {
  const nodes = selectGistNodes(content.gist.nodes);
  const result =
    content.gist.nodes.at(-1)?.note ??
    content.finalScan.join(" ");

  return (
      <figure className="flex min-h-0 flex-1 flex-col justify-center">
        <figcaption className="text-xs text-muted-foreground">
          {content.gist.caption}
        </figcaption>

        <ol className="mt-4 flex flex-col">
          {nodes.map((node, index) => (
            <Fragment key={node.step.id}>
              <ArrayNode step={node.step} />
              {index < nodes.length - 1 ? (
                <li
                  aria-label={`Then ${getPlainArrowLabel(
                    getArrowLabel(
                      content.gist.nodes,
                      node.sourceIndex,
                      nodes[index + 1].sourceIndex,
                    ),
                  )}`}
                >
                  <RoughArrow
                    label={getArrowLabel(
                      content.gist.nodes,
                      node.sourceIndex,
                      nodes[index + 1].sourceIndex,
                    )}
                  />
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
  );
}
