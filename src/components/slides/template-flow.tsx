"use client";

import {
  Background,
  BackgroundVariant,
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";

type FlowNode = Node<{ label: string; tone: "blue" | "mauve" | "green" | "peach" }, "step">;

const toneClasses = {
  blue: "border-blue/45 text-blue",
  mauve: "border-mauve/45 text-mauve",
  green: "border-green/45 text-green",
  peach: "border-peach/45 text-peach",
};

function StepNode({ data }: NodeProps<FlowNode>) {
  return (
    <div
      className={`rounded-lg border bg-base/95 px-2.5 py-1.5 text-center font-mono text-[0.58rem] font-bold shadow-sm ${toneClasses[data.tone]}`}
    >
      <Handle type="target" position={Position.Left} className="opacity-0" />
      {data.label}
      <Handle type="source" position={Position.Right} className="opacity-0" />
    </div>
  );
}

const nodeTypes = { step: StepNode };

const nodes: FlowNode[] = [
  {
    id: "read",
    type: "step",
    position: { x: 0, y: 29 },
    data: { label: "read v", tone: "blue" },
    draggable: false,
  },
  {
    id: "check",
    type: "step",
    position: { x: 94, y: 29 },
    data: { label: "valid + misplaced?", tone: "mauve" },
    draggable: false,
  },
  {
    id: "swap",
    type: "step",
    position: { x: 234, y: 2 },
    data: { label: "swap · keep i", tone: "peach" },
    draggable: false,
  },
  {
    id: "advance",
    type: "step",
    position: { x: 234, y: 58 },
    data: { label: "advance i", tone: "green" },
    draggable: false,
  },
];

const edges: Edge[] = [
  { id: "read-check", source: "read", target: "check" },
  { id: "check-swap", source: "check", target: "swap", label: "yes" },
  { id: "check-advance", source: "check", target: "advance", label: "no" },
  {
    id: "swap-read",
    source: "swap",
    target: "read",
    animated: true,
    style: { stroke: "var(--peach)" },
  },
];

export function TemplateFlow() {
  return (
    <div className="h-24 shrink-0 overflow-hidden rounded-lg bg-crust/55" aria-label="Placement loop flow diagram">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.08 }}
        nodesConnectable={false}
        nodesFocusable={false}
        elementsSelectable={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
      >
        <Background variant={BackgroundVariant.Dots} gap={14} size={0.7} color="var(--surface1)" />
      </ReactFlow>
    </div>
  );
}
