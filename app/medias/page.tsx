"use client";

import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Link from "next/link";

type Source = {
  id: string;
  name: string;
  type: string; // e.g., wire, agency, local
  reliability: number; // 0-100
};

type ChainNode = Source & { level: number };

type Media = {
  id: string;
  name: string;
  country?: string;
  description?: string;
  primarySources: Source[]; // direct suppliers / sources
};

const MOCK_MEDIAS: Media[] = [
  {
    id: "m1",
    name: "GeoTV",
    country: "Georgia",
    description: "National TV channel covering politics and economy.",
    primarySources: [
      { id: "s1", name: "AP", type: "agency", reliability: 92 },
      { id: "s2", name: "Local Bureau Tbilisi", type: "local", reliability: 74 },
    ],
  },
  {
    id: "m2",
    name: "BusinessBloom",
    country: "International",
    description: "Financial news provider (imitates Bloomberg chain view).",
    primarySources: [
      { id: "s3", name: "Reuters", type: "agency", reliability: 95 },
      { id: "s4", name: "MarketWire", type: "wire", reliability: 85 },
    ],
  },
  {
    id: "m3",
    name: "Regional Voice",
    country: "Georgia",
    description: "Regional network with many local reporters.",
    primarySources: [
      { id: "s5", name: "Local Bureau Batumi", type: "local", reliability: 68 },
      { id: "s6", name: "Freelance Reporter K", type: "freelance", reliability: 55 },
    ],
  },
];

async function fetchMedias(): Promise<Media[]> {
  return new Promise((res) => setTimeout(() => res(MOCK_MEDIAS), 120));
}

export default function MediasPage() {
  const [medias, setMedias] = useState<Media[]>([]);
  const [selected, setSelected] = useState<Media | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchMedias().then((m) => {
      if (!mounted) return;
      setMedias(m);
      setSelected(m[0] ?? null);
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const chain = useMemo<ChainNode[]>(() => {
    if (!selected) return [] as ChainNode[];
    // Expand chain: primary sources -> imagined upstream suppliers
    const chainAcc: ChainNode[] = [];
    selected.primarySources.forEach((s, idx) => {
      chainAcc.push({ ...s, level: 1 });
      // add simulated upstream suppliers
      if (s.type === "agency") {
        chainAcc.push({ id: `${s.id}-u1`, name: `${s.name} Global Desk`, type: "global", reliability: Math.max(80, s.reliability - 5), level: 2 });
      } else if (s.type === "wire") {
        chainAcc.push({ id: `${s.id}-u1`, name: `${s.name} Exchange`, type: "exchange", reliability: Math.max(70, s.reliability - 8), level: 2 });
        chainAcc.push({ id: `${s.id}-u2`, name: `Data Feed ${idx + 1}`, type: "datafeed", reliability: 60, level: 3 });
      } else if (s.type === "local") {
        chainAcc.push({ id: `${s.id}-u1`, name: `Regional Hub`, type: "hub", reliability: Math.max(60, s.reliability - 10), level: 2 });
      } else {
        chainAcc.push({ id: `${s.id}-u1`, name: `Aggregator ${idx + 1}`, type: "aggregator", reliability: Math.max(50, s.reliability - 15), level: 2 });
      }
    });
    return chainAcc;
  }, [selected]);

  // Small SVG diagram component that lays out nodes by level and draws connectors.
  function Diagram({ nodes }: { nodes: ChainNode[] }) {
    if (!nodes || nodes.length === 0) return <div className="text-sm text-gray-500">არ არის მონაცემი დიაგრამისთვის.</div>;

    const levels: Record<number, ChainNode[]> = {};
    let maxLevel = 1;
    nodes.forEach((n) => {
      levels[n.level] = levels[n.level] || [];
      levels[n.level].push(n);
      if (n.level > maxLevel) maxLevel = n.level;
    });

    const svgWidth = 600; // will scale with viewBox
    const levelHeight = 90;
    const svgHeight = levelHeight * maxLevel;

    // compute positions
    const positions: Record<string, { x: number; y: number }> = {};
    for (let lvl = 1; lvl <= maxLevel; lvl++) {
      const arr = levels[lvl] || [];
      const count = arr.length;
      arr.forEach((node, i) => {
        const x = ((i + 1) * svgWidth) / (count + 1);
        const y = (lvl - 1) * levelHeight + levelHeight / 2;
        positions[node.id] = { x, y };
      });
    }

    // helper to find parent: nearest prior node with level-1
    function findParent(child: ChainNode) {
      const targetLevel = child.level - 1;
      if (targetLevel < 1) return null;
      const candidates = levels[targetLevel] || [];
      if (candidates.length === 0) return null;
      // choose candidate with closest index (by x distance)
      let best = candidates[0];
      let bestDist = Math.abs((positions[best.id]?.x ?? 0) - (positions[child.id]?.x ?? 0));
      for (const c of candidates) {
        const d = Math.abs((positions[c.id]?.x ?? 0) - (positions[child.id]?.x ?? 0));
        if (d < bestDist) {
          best = c;
          bestDist = d;
        }
      }
      return best;
    }

    return (
      <div className="w-full overflow-auto">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6" fill="#9CA3AF" />
            </marker>
          </defs>

          {/* connectors */}
          {nodes.map((n) => {
            if (n.level === 1) return null;
            const parent = findParent(n);
            if (!parent) return null;
            const p = positions[parent.id];
            const c = positions[n.id];
            return (
              <line
                key={`line-${n.id}`}
                x1={p.x}
                y1={p.y + 18}
                x2={c.x}
                y2={c.y - 18}
                stroke="#d1d5db"
                strokeWidth={2}
                markerEnd="url(#arrow)"
              />
            );
          })}

          {/* nodes */}
          {nodes.map((n) => {
            const pos = positions[n.id];
            if (!pos) return null;
            const color = n.level === 1 ? "#ef4444" : n.level === 2 ? "#f97316" : "#06b6d4";
            return (
              <g key={n.id} transform={`translate(${pos.x - 60}, ${pos.y - 18})`}>
                <rect width={120} height={36} rx={8} fill="#fff" stroke="#e5e7eb" />
                <rect x={0} y={0} width={8} height={36} rx={6} fill={color} />
                <text x={14} y={22} fontSize={12} fill="#111827">{n.name}</text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
        <main className="flex-1 lg:mr-80">
          <div className="bg-white shadow sm:rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-semibold text-gray-800">მედია მიმწოდებლები</h1>
                <p className="text-sm text-gray-500">დაათვალიერეთ მედია და მათი ინფორმაცია მომწოდებლების ჯაჭვი.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <section className="lg:col-span-2">
                {loading && <div className="text-sm text-gray-500">იტვირთება...</div>}

                <div className="space-y-3">
                  {medias.map((m) => (
                    <article
                      key={m.id}
                      onClick={() => setSelected(m)}
                      className={`cursor-pointer p-4 rounded-lg border transition-colors hover:shadow-md flex items-start gap-4 ${selected?.id === m.id ? "ring-2 ring-red-300" : ""}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-medium text-gray-800">{m.name}</h3>
                          <div className="text-sm text-gray-500">{m.country}</div>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{m.description}</p>
                        <div className="mt-2 flex items-center gap-3">
                          <span className="text-xs px-2 py-1 bg-gray-100 rounded">წყაროები: {m.primarySources.length}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <aside className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  {selected ? (
                    <>
                      <h4 className="text-lg font-semibold text-gray-800">{selected.name}</h4>
                      <p className="text-sm text-gray-600">{selected.description}</p>

                      <div className="mt-4">
                        <h5 className="text-sm font-medium text-gray-700">Primary sources</h5>
                        <ul className="mt-2 space-y-2">
                          {selected.primarySources.map((s) => (
                            <li key={s.id} className="flex items-center justify-between">
                              <div>
                                <div className="text-sm font-medium">{s.name}</div>
                                <div className="text-xs text-gray-500">{s.type} — reliability {s.reliability}%</div>
                              </div>
                              <div className="text-xs text-gray-400">level 1</div>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4">
                        <h5 className="text-sm font-medium text-gray-700">Supplier chain (upstream)</h5>
                        <div className="mt-2 space-y-3">
                          {chain.map((c) => (
                            <div key={c.id} className="p-3 bg-white rounded-lg border flex items-center justify-between">
                              <div>
                                <div className="text-sm font-medium">{c.name}</div>
                                <div className="text-xs text-gray-500">{c.type} — reliability {c.reliability}%</div>
                              </div>
                              <div className="text-xs text-gray-400">level {c.level}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4">
                        <Link href="#" className="inline-block px-3 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700">View more</Link>
                      </div>
                    </>
                  ) : (
                    <div className="text-sm text-gray-500">აირჩიეთ მედია ჩამონათვალიდან.</div>
                  )}
                </div>
              </aside>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
