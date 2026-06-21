"use client";

import { useEffect, useState } from "react";
import {
  Database,
  Search,
  FileDown,
  FileText,
  Tags,
  ShieldCheck,
  Boxes,
  Network,
  Sparkles,
  Check,
  Loader2,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CASES } from "@/data/cases";

const PIPELINE = [
  { icon: Search, label: "Indian Kanoon Search", detail: "Query dowry-related judgments" },
  { icon: FileDown, label: "Case Scraper", detail: "Fetch raw judgment text" },
  { icon: FileText, label: "Markdown Storage", detail: "Store as local .md files" },
  { icon: Tags, label: "Metadata Extraction", detail: "Court, year, sections, outcome" },
  { icon: ShieldCheck, label: "PII Cleaning", detail: "Mask names, numbers, addresses" },
  { icon: Boxes, label: "Embedding Generation", detail: "Vectorize case text" },
  { icon: Database, label: "Relevance Index", detail: "Build searchable index" },
  { icon: Network, label: "Graph Context", detail: "Link cases, sections, outcomes" },
  { icon: Sparkles, label: "ULIS Results", detail: "Ready to serve queries" },
];

const STATS = [
  { icon: FileDown, label: "Sources fetched", value: `${CASES.length}` },
  { icon: FileText, label: "Text extracted", value: `${CASES.length} docs` },
  { icon: Tags, label: "Metadata generated", value: `${CASES.length} records` },
  { icon: Boxes, label: "Embeddings created", value: `${CASES.length} vectors` },
  { icon: Network, label: "Case graph built", value: "1 graph" },
  { icon: CheckCircle2, label: "Ready for search", value: "Yes" },
];

export default function IngestionPage() {
  const [step, setStep] = useState(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (step >= PIPELINE.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), 650);
    return () => clearTimeout(t);
  }, [step, runId]);

  const done = step >= PIPELINE.length;

  function rerun() {
    setStep(0);
    setRunId((r) => r + 1);
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <Badge variant="accent">
        <Database className="h-3.5 w-3.5" />
        Data Ingestion Demo
      </Badge>
      <h1 className="mt-4 text-3xl font-bold tracking-tight glow-text sm:text-4xl">
        Legal Intelligence Pipeline
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        How ULIS turns raw judgments into a searchable, privacy-safe knowledge
        base.
      </p>

      <div className="mt-5 flex items-center gap-3">
        <Button variant="secondary" onClick={rerun}>
          <RefreshCw className="h-4 w-4" />
          Re-run pipeline
        </Button>
        {done ? (
          <Badge variant="success">
            <Check className="h-3.5 w-3.5" />
            Pipeline complete
          </Badge>
        ) : (
          <Badge variant="primary">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Running… {step}/{PIPELINE.length}
          </Badge>
        )}
      </div>

      {/* Pipeline stages */}
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PIPELINE.map((stage, i) => {
          const isDone = i < step;
          const isActive = i === step;
          return (
            <GlassCard
              key={stage.label}
              className={
                "flex items-start gap-3 p-4 transition-all " +
                (isDone
                  ? "border-accent/40"
                  : isActive
                    ? "border-primary/50"
                    : "opacity-50")
              }
            >
              <span
                className={
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg " +
                  (isDone
                    ? "bg-accent/20 text-accent"
                    : isActive
                      ? "bg-primary/20 text-primary"
                      : "bg-black/[0.03] text-muted")
                }
              >
                {isDone ? (
                  <Check className="h-5 w-5" />
                ) : isActive ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <stage.icon className="h-5 w-5" />
                )}
              </span>
              <div>
                <p className="text-sm font-medium">{stage.label}</p>
                <p className="text-xs text-muted">{stage.detail}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Summary stats */}
      <h2 className="mt-12 mb-4 text-xl font-bold tracking-tight">
        Ingestion Summary
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {STATS.map((s) => (
          <GlassCard key={s.label} className="flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <s.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-semibold">{done ? s.value : "—"}</p>
              <p className="text-xs text-muted">{s.label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Indexed documents table */}
      <h2 className="mt-12 mb-4 text-xl font-bold tracking-tight">
        Indexed Documents
        <span className="ml-2 text-sm font-normal text-muted">
          {CASES.length} cases
        </span>
      </h2>
      <GlassCard className="overflow-x-auto p-0">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-card-border text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Court</th>
              <th className="px-4 py-3">Year</th>
              <th className="px-4 py-3">Sections</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {CASES.map((c) => (
              <tr
                key={c.id}
                className="border-b border-card-border/50 last:border-0"
              >
                <td className="px-4 py-3 font-mono text-xs text-muted">
                  {c.id}
                </td>
                <td className="px-4 py-3">{c.title}</td>
                <td className="px-4 py-3 text-muted">{c.court}</td>
                <td className="px-4 py-3 text-muted">{c.year}</td>
                <td className="px-4 py-3">
                  <span className="text-xs text-muted">
                    {c.sections.join(", ")}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={done ? "success" : "default"}>
                    {done ? "Indexed" : "Pending"}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </section>
  );
}
