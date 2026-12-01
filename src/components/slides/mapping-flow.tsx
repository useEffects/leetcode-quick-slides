"use client";

import { useMemo } from "react";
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

type MappingNode = Node<{ label: string }, "mapping">;

function MappingNodeView({ data }: NodeProps<MappingNode>) {
  return (
    <div className="rounded-lg border border-mauve/40 bg-base/95 px-3 py-1.5 text-center font-mono text-[0.65rem] font-semibold text-mauve shadow-sm">
      <Handle type="target" position={Position.Left} className="opacity-0" />
      {data.label}
      <Handle type="source" position={Position.Right} className="opacity-0" />
    </div>
  );
}

const nodeTypes = { mapping: MappingNodeView };

export function MappingFlow({ mapping }: { mapping: Array<{ label: string; value: string }> }) {
  const { nodes, edges } = useMemo(() => {
    const nodes: MappingNode[] = mapping.flatMap((item, index) => [
      {
        id: `label-${index}`,
        type: "mapping",
        position: { x: 8, y: index * 54 + 8 },
        data: { label: item.label },
        draggable: false,
      },
      {
        id: `value-${index}`,
        type: "mapping",
        position: { x: 150, y: index * 54 + 8 },
        data: { label: item.value },
        draggable: false,
      },
    ]);
    const edges: Edge[] = mapping.map((_, index) => ({
      id: `edge-${index}`,
      source: `label-${index}`,
      target: `value-${index}`,
      animated: true,
      style: { stroke: "var(--mauve)", strokeWidth: 1.5 },
    }));
    return { nodes, edges };
  }, [mapping]);

  return (
    <div className="h-[9.7rem] min-h-0 overflow-hidden rounded-lg bg-crust/45" aria-label="Index mapping diagram">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.12 }}
        nodesConnectable={false}
        nodesFocusable={false}
        elementsSelectable={false}
        panOnDrag={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        zoomOnDoubleClick={false}
        preventScrolling={false}
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={0.8} color="var(--surface1)" />
      </ReactFlow>
    </div>
  );
}
