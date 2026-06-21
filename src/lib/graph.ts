import type { Edge, Node } from "@xyflow/react";
import type { DashboardData } from "@/lib/types";

const COMMON = {
  color: "#14161a",
  borderRadius: 12,
  padding: "8px 12px",
  fontSize: 12,
  width: 168,
  textAlign: "center" as const,
  boxShadow: "0 1px 2px rgba(16,18,40,0.06), 0 8px 24px -16px rgba(16,18,40,0.18)",
};

const STYLES = {
  user: { ...COMMON, border: "1.5px solid #d97706", background: "rgba(245,158,11,0.16)", fontWeight: 700 },
  case: { ...COMMON, border: "1px solid #6366f1", background: "rgba(99,102,241,0.10)" },
  section: { ...COMMON, border: "1px solid #8b5cf6", background: "rgba(139,92,246,0.10)" },
  outcome: { ...COMMON, border: "1px solid #10b981", background: "rgba(16,185,129,0.10)" },
  evidence: { ...COMMON, border: "1px solid #cbd2dc", background: "#ffffff" },
};

const EDGE_BASE: Partial<Edge> = {
  style: { stroke: "rgba(17,18,26,0.18)" },
  labelStyle: { fill: "#6b7280", fontSize: 10 },
  labelBgStyle: { fill: "#ffffff" },
};

/** Build a React Flow graph linking the user's case to similar cases,
 *  evidence, sections, and outcomes. */
export function buildGraph(data: DashboardData): {
  nodes: Node[];
  edges: Edge[];
} {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const cases = data.scored.slice(0, 3);

  nodes.push({
    id: "user",
    position: { x: 380, y: 260 },
    data: { label: "Your Case" },
    style: STYLES.user,
  });

  // Evidence the user already has (left column)
  const evidence = data.evidence.filter((e) => e.available).slice(0, 3);
  evidence.forEach((e, i) => {
    const id = `ev-${i}`;
    nodes.push({
      id,
      position: { x: 40, y: 160 + i * 120 },
      data: { label: e.item },
      style: STYLES.evidence,
    });
    edges.push({
      id: `e-${id}-user`,
      source: id,
      target: "user",
      label: "supports",
      ...EDGE_BASE,
    });
  });

  // Similar cases (middle-right column)
  const sectionIdx = new Map<string, string>();
  const outcomeIdx = new Map<string, string>();

  cases.forEach((sc, i) => {
    const cid = `case-${i}`;
    nodes.push({
      id: cid,
      position: { x: 720, y: 120 + i * 160 },
      data: { label: `${sc.case.title} · ${sc.relevance.similarity_score}%` },
      style: STYLES.case,
    });
    edges.push({
      id: `e-user-${cid}`,
      source: "user",
      target: cid,
      label: "similar to",
      animated: true,
      ...EDGE_BASE,
    });

    for (const sec of sc.case.sections) {
      if (!sectionIdx.has(sec)) {
        const sid = `sec-${sectionIdx.size}`;
        sectionIdx.set(sec, sid);
        nodes.push({
          id: sid,
          position: { x: 1080, y: 60 + sectionIdx.size * 100 },
          data: { label: sec },
          style: STYLES.section,
        });
      }
      edges.push({
        id: `e-${cid}-${sectionIdx.get(sec)}`,
        source: cid,
        target: sectionIdx.get(sec)!,
        label: "uses section",
        ...EDGE_BASE,
      });
    }

    const outcome = sc.case.outcome;
    if (!outcomeIdx.has(outcome)) {
      const oid = `out-${outcomeIdx.size}`;
      outcomeIdx.set(outcome, oid);
      nodes.push({
        id: oid,
        position: { x: 1080, y: 460 + outcomeIdx.size * 90 },
        data: { label: outcome },
        style: STYLES.outcome,
      });
    }
    edges.push({
      id: `e-${cid}-${outcomeIdx.get(outcome)}`,
      source: cid,
      target: outcomeIdx.get(outcome)!,
      label: "led to",
      ...EDGE_BASE,
    });
  });

  return { nodes, edges };
}
