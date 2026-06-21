"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Upload, ShieldCheck, X } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { VoiceButton } from "@/components/analyze/voice-button";
import { AnalyzeLoader } from "@/components/analyze/analyze-loader";
import {
  PROMPT_CHIPS,
  ROLES,
  DESIRED_OUTCOMES,
  STATES,
  EVIDENCE_OPTIONS,
  MASK_STEPS,
} from "@/lib/constants";
import { maskPii } from "@/lib/pii";
import { saveInput, saveMask } from "@/lib/session";
import type { DesiredOutcome, UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function AnalyzePage() {
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [role, setRole] = useState<UserRole>("Complainant");
  const [state, setState] = useState(STATES[0]);
  const [outcome, setOutcome] = useState<DesiredOutcome>("Understand case");
  const [evidence, setEvidence] = useState<string[]>([]);
  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  function toggleEvidence(item: string) {
    setEvidence((prev) =>
      prev.includes(item)
        ? prev.filter((e) => e !== item)
        : [...prev, item],
    );
  }

  function appendChip(text: string) {
    setDescription((prev) => (prev ? `${prev.trim()} ${text}` : text));
  }

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []).map((f) => f.name);
    setFiles((prev) => [...prev, ...picked]);
    e.target.value = "";
  }

  function startAnalysis() {
    const input = {
      description: description.trim(),
      state,
      role,
      desiredOutcome: outcome,
      evidenceAvailable: evidence,
    };
    saveInput(input);
    saveMask(maskPii(input.description));
    setLoading(true);
  }

  const canAnalyze = description.trim().length > 10;

  return (
    <section className="mx-auto max-w-4xl px-5 py-12">
      <Badge variant="accent">
        <Sparkles className="h-3.5 w-3.5" />
        Step 1 · Describe your situation
      </Badge>
      <h1 className="mt-4 text-3xl font-bold tracking-tight glow-text sm:text-4xl">
        Analyze My Case
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Explain what happened in simple English or Hinglish. ULIS will mask your
        personal details before any analysis.
      </p>

      <GlassCard className="mt-8 space-y-6">
        {/* Description + voice */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm text-muted">Your case description</span>
            <VoiceButton onResult={(t) => appendChip(t)} />
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            placeholder="e.g. My in-laws are repeatedly demanding money from my parents and threatening me…"
            className="w-full resize-y rounded-xl border border-card-border bg-black/[0.03] p-4 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-primary/50"
          />
          <div className="mt-1 text-right text-xs text-muted/70">
            {description.trim().length} characters
          </div>
        </div>

        {/* Prompt chips */}
        <div>
          <span className="mb-2 block text-sm text-muted">
            Or start from an example
          </span>
          <div className="flex flex-wrap gap-2">
            {PROMPT_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => appendChip(chip)}
                className="rounded-full border border-card-border bg-black/[0.03] px-3 py-1.5 text-xs text-muted transition-colors hover:border-primary/40 hover:text-foreground"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Selectors */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Select
            label="Your role"
            options={ROLES}
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
          />
          <Select
            label="State / jurisdiction"
            options={STATES}
            value={state}
            onChange={(e) => setState(e.target.value)}
          />
          <Select
            label="What you want"
            options={DESIRED_OUTCOMES}
            value={outcome}
            onChange={(e) => setOutcome(e.target.value as DesiredOutcome)}
          />
        </div>

        {/* Evidence chips */}
        <div>
          <span className="mb-2 block text-sm text-muted">
            Evidence you already have (optional)
          </span>
          <div className="flex flex-wrap gap-2">
            {EVIDENCE_OPTIONS.map((item) => {
              const active = evidence.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleEvidence(item)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs transition-colors",
                    active
                      ? "border-accent/50 bg-accent/15 text-accent"
                      : "border-card-border bg-black/[0.03] text-muted hover:text-foreground",
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Upload stub */}
        <div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-card-border bg-black/[0.03] px-4 py-2.5 text-sm text-muted transition-colors hover:border-primary/40 hover:text-foreground">
            <Upload className="h-4 w-4" />
            Upload evidence (optional)
            <input
              type="file"
              multiple
              className="hidden"
              onChange={onFiles}
            />
          </label>
          {files.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {files.map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/[0.03] px-3 py-1 text-xs text-muted"
                >
                  {name}
                  <button
                    type="button"
                    onClick={() =>
                      setFiles((prev) => prev.filter((_, idx) => idx !== i))
                    }
                    aria-label={`Remove ${name}`}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Privacy notice + CTA */}
        <div className="flex items-center gap-2 text-xs text-muted">
          <ShieldCheck className="h-4 w-4 text-accent" />
          Your personal details are masked before analysis. Nothing is stored
          permanently in this demo.
        </div>

        <Button
          size="lg"
          className="w-full"
          disabled={!canAnalyze}
          onClick={startAnalysis}
        >
          <Sparkles className="h-4 w-4" />
          Analyze My Case
        </Button>
        {!canAnalyze && (
          <p className="-mt-3 text-center text-xs text-muted/70">
            Add a few more words about your situation to continue.
          </p>
        )}
      </GlassCard>

      {loading && (
        <AnalyzeLoader
          steps={MASK_STEPS}
          onComplete={() => router.push("/privacy")}
        />
      )}
    </section>
  );
}
