"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { GitGraph } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { buildDashboard } from "@/lib/analysis";
import { buildGraph } from "@/lib/graph";
import { loadInput } from "@/lib/session";
import type { UserCaseInput } from "@/lib/types";

const LEGEND = [
  { color: "#d97706", label: "Your case" },
  { color: "#6366f1", label: "Similar case" },
  { color: "#8b5cf6", label: "Legal section" },
  { color: "#10b981", label: "Outcome" },
  { color: "#94a3b8", label: "Evidence" },
];

export default function GraphPage() {
  const [input, setInput] = useState<UserCaseInput | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInput(loadInput());
    setHydrated(true);
  }, []);

  const graph = useMemo(
    () => (input ? buildGraph(buildDashboard(input)) : null),
    [input],
  );

  if (hydrated && !graph) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h1 className="text-2xl font-bold">No case graph yet</h1>
        <p className="mt-2 text-muted">
          Analyze a case to see how it connects to similar judgments.
        </p>
        <Link href="/analyze" className="mt-6 inline-block">
          <Button>Analyze My Case</Button>
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <Badge variant="accent">
        <GitGraph className="h-3.5 w-3.5" />
        Case Graph
      </Badge>
      <h1 className="mt-4 text-3xl font-bold tracking-tight glow-text sm:text-4xl">
        Case Graph
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        How your situation connects to similar cases, their evidence, legal
        sections, and outcomes.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {LEGEND.map((l) => (
          <span key={l.label} className="flex items-center gap-2 text-sm text-muted">
            <span
              className="h-3 w-3 rounded-sm"
              style={{ backgroundColor: l.color }}
            />
            {l.label}
          </span>
        ))}
      </div>

      <GlassCard className="mt-6 h-[70vh] overflow-hidden p-0">
        {graph && (
          <ReactFlow
            nodes={graph.nodes}
            edges={graph.edges}
            fitView
            nodesConnectable={false}
            edgesFocusable={false}
          >
            <Background color="rgba(17,18,26,0.07)" gap={20} />
            <Controls showInteractive={false} />
          </ReactFlow>
        )}
      </GlassCard>
    </section>
  );
}
