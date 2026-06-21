"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  ShieldCheck,
  Lightbulb,
  FileText,
  BarChart3,
  GitGraph,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";

const HERO_CARDS = [
  { icon: Search, label: "Similar cases found", value: "8 matches" },
  { icon: Lightbulb, label: "Evidence clues extracted", value: "12 clues" },
  { icon: ShieldCheck, label: "PII masked", value: "4 entities" },
  { icon: FileText, label: "Strategy report ready", value: "1-click" },
];

const FEATURES = [
  {
    icon: Search,
    title: "Similar Case Finder",
    desc: "Compare your situation with indexed past dowry-related judgments.",
  },
  {
    icon: BarChart3,
    title: "Comparative Analytics",
    desc: "See outcome patterns, evidence impact, and winning factors across cases.",
  },
  {
    icon: Lightbulb,
    title: "Winning Clues & Gaps",
    desc: "Extract what worked, what failed, and what your case is missing.",
  },
  {
    icon: ShieldCheck,
    title: "PII Masking",
    desc: "Personal information is masked before any analysis happens.",
  },
  {
    icon: GitGraph,
    title: "Case Graph",
    desc: "Visualize how cases, evidence, sections, and outcomes connect.",
  },
  {
    icon: FileText,
    title: "Strategy Report",
    desc: "Generate a clear preparation report you can review with a lawyer.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      {/* Hero */}
      <section className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Badge variant="primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            AI Legal Intelligence · Dowry Disputes
          </Badge>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Find <span className="text-gradient">Legal Clues</span> From Similar
            Dowry Cases
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            ULIS compares your situation with past judgments, explains relevance,
            highlights evidence gaps, and helps you prepare better with AI.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/analyze">
              <Button size="lg">Analyze My Case</Button>
            </Link>
            <Link href="/results">
              <Button size="lg" variant="secondary">
                View Demo
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Animated hero cards */}
        <div className="grid grid-cols-2 gap-4">
          {HERO_CARDS.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
            >
              <GlassCard hover className="h-full">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 text-amber-600">
                  <card.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-sm text-muted">{card.label}</p>
                <p className="mt-1 text-xl font-semibold">{card.value}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-12">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Everything you need to prepare
        </h2>
        <p className="mt-2 text-muted">
          Understand your case · Find similar judgments · Prepare better ·
          Protect privacy
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <GlassCard hover className="h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <Reveal>
        <GlassCard className="flex flex-col items-center gap-5 py-12 text-center">
          <h2 className="max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to understand your case?
          </h2>
          <p className="max-w-lg text-muted">
            Enter your situation in simple English or Hinglish. ULIS handles the
            rest — privately and on-device for this demo.
          </p>
          <Link href="/analyze">
            <Button size="lg">Analyze My Case</Button>
          </Link>
        </GlassCard>
        </Reveal>
      </section>
    </div>
  );
}
