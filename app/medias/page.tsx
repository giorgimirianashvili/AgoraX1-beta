"use client";

import React, { useEffect, useMemo, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { 
  Search, 
  TrendingUp, 
  Globe, 
  Newspaper, 
  Radio, 
  Tv,
  ArrowRight,
  ExternalLink,
  Shield,
  CheckCircle2,
  AlertCircle,
  Sparkles
} from "lucide-react";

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
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());

  useEffect(() => {
    setMounted(true);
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

  // Intersection Observer for animations
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((ref, id) => {
      if (!ref) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, id]));
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(ref);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [medias]);

  const chain = useMemo<ChainNode[]>(() => {
    if (!selected) return [] as ChainNode[];
    // Expand chain: primary sources -> imagined upstream suppliers
    const chainAcc: ChainNode[] = [];
    selected.primarySources.forEach((s, idx) => {
      // Add primary source (level 1)
      chainAcc.push({ ...s, level: 1 });
      
      // Add upstream suppliers based on type
      if (s.type === "agency") {
        chainAcc.push({ 
          id: `${s.id}-u1`, 
          name: `${s.name} Global Desk`, 
          type: "global", 
          reliability: Math.max(80, s.reliability - 5), 
          level: 2,
          parentId: s.id // Track parent
        } as ChainNode & { parentId?: string });
      } else if (s.type === "wire") {
        const level2Id = `${s.id}-u1`;
        chainAcc.push({ 
          id: level2Id, 
          name: `${s.name} Exchange`, 
          type: "exchange", 
          reliability: Math.max(70, s.reliability - 8), 
          level: 2,
          parentId: s.id // Track parent
        } as ChainNode & { parentId?: string });
        // Level 3 connects to level 2
        chainAcc.push({ 
          id: `${s.id}-u2`, 
          name: `Data Feed ${idx + 1}`, 
          type: "datafeed", 
          reliability: 60, 
          level: 3,
          parentId: level2Id // Track parent
        } as ChainNode & { parentId?: string });
      } else if (s.type === "local") {
        chainAcc.push({ 
          id: `${s.id}-u1`, 
          name: `Regional Hub`, 
          type: "hub", 
          reliability: Math.max(60, s.reliability - 10), 
          level: 2,
          parentId: s.id // Track parent
        } as ChainNode & { parentId?: string });
      } else {
        chainAcc.push({ 
          id: `${s.id}-u1`, 
          name: `Aggregator ${idx + 1}`, 
          type: "aggregator", 
          reliability: Math.max(50, s.reliability - 15), 
          level: 2,
          parentId: s.id // Track parent
        } as ChainNode & { parentId?: string });
      }
    });
    return chainAcc;
  }, [selected]);

  const filteredMedias = useMemo(() => {
    if (!searchQuery.trim()) return medias;
    const query = searchQuery.toLowerCase();
    return medias.filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.country?.toLowerCase().includes(query) ||
        m.description?.toLowerCase().includes(query)
    );
  }, [medias, searchQuery]);

  const getMediaIcon = (name: string) => {
    if (name.toLowerCase().includes("tv")) return <Tv className="w-5 h-5" />;
    if (name.toLowerCase().includes("radio")) return <Radio className="w-5 h-5" />;
    if (name.toLowerCase().includes("news")) return <Newspaper className="w-5 h-5" />;
    return <Globe className="w-5 h-5" />;
  };

  const getReliabilityColor = (reliability: number) => {
    if (reliability >= 80) return "text-green-600 bg-green-50";
    if (reliability >= 60) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getReliabilityBadge = (reliability: number) => {
    if (reliability >= 80) return "მაღალი";
    if (reliability >= 60) return "საშუალო";
    return "დაბალი";
  };

  // Enhanced SVG diagram component with expand/collapse
  function Diagram({ nodes }: { nodes: ChainNode[] }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [zoom, setZoom] = useState(1);

    if (!nodes || nodes.length === 0) return (
      <div className="text-sm text-gray-500 p-8 text-center bg-gray-50 rounded-xl">
        არ არის მონაცემი დიაგრამისთვის.
      </div>
    );

    const levels: Record<number, ChainNode[]> = {};
    let maxLevel = 1;
    nodes.forEach((n) => {
      levels[n.level] = levels[n.level] || [];
      levels[n.level].push(n);
      if (n.level > maxLevel) maxLevel = n.level;
    });

    // Improved spacing calculation
    const baseWidth = isExpanded ? 900 : 600;
    const svgWidth = baseWidth * zoom;
    const levelHeight = isExpanded ? 120 : 100;
    const svgHeight = (levelHeight * maxLevel + 60) * zoom;
    const nodeWidth = isExpanded ? 160 : 140;
    const nodeHeight = isExpanded ? 50 : 40;

    // Build parent-child map for better organization
    const parentMap: Record<string, string[]> = {};
    const positions: Record<string, { x: number; y: number }> = {};
    
    // First pass: organize nodes by parent
    nodes.forEach((node) => {
      const parentId = (node as any).parentId;
      if (parentId) {
        if (!parentMap[parentId]) parentMap[parentId] = [];
        parentMap[parentId].push(node.id);
      }
    });
    
    // Calculate positions with better grouping
    const padding = nodeWidth / 2 + 20;
    const minX = padding;
    const maxX = svgWidth - padding;
    
    for (let lvl = 1; lvl <= maxLevel; lvl++) {
      const arr = levels[lvl] || [];
      
      if (lvl === 1) {
        // Level 1: evenly spaced with padding
        const availableWidth = maxX - minX;
        const spacing = arr.length > 1 ? availableWidth / (arr.length - 1) : svgWidth / 2;
        arr.forEach((node, i) => {
          const x = arr.length === 1 ? svgWidth / 2 : minX + (i * spacing);
          const y = levelHeight / 2 + 30;
          positions[node.id] = { x: Math.max(minX, Math.min(maxX, x)), y };
        });
      } else {
        // Level 2+: position based on parent location
        arr.forEach((node) => {
          const parentId = (node as any).parentId;
          if (parentId && positions[parentId]) {
            const parentX = positions[parentId].x;
            const siblings = parentMap[parentId] || [];
            const siblingIndex = siblings.indexOf(node.id);
            
            if (siblings.length === 1) {
              // Single child: position directly below parent
              positions[node.id] = {
                x: Math.max(minX, Math.min(maxX, parentX)),
                y: (lvl - 1) * levelHeight + levelHeight / 2 + 30
              };
            } else {
              // Multiple children: distribute around parent
              const spread = Math.min(180, nodeWidth * 1.8);
              const offset = (siblingIndex - (siblings.length - 1) / 2) * spread;
              const newX = parentX + offset;
              positions[node.id] = {
                x: Math.max(minX, Math.min(maxX, newX)),
                y: (lvl - 1) * levelHeight + levelHeight / 2 + 30
              };
            }
          } else {
            // Fallback: evenly spaced if no parent found
            const availableWidth = maxX - minX;
            const spacing = arr.length > 1 ? availableWidth / (arr.length - 1) : svgWidth / 2;
            const index = arr.indexOf(node);
            const x = arr.length === 1 ? svgWidth / 2 : minX + (index * spacing);
            positions[node.id] = {
              x: Math.max(minX, Math.min(maxX, x)),
              y: (lvl - 1) * levelHeight + levelHeight / 2 + 30
            };
          }
        });
      }
    }

    function findParent(child: ChainNode) {
      const targetLevel = child.level - 1;
      if (targetLevel < 1) return null;
      const candidates = levels[targetLevel] || [];
      if (candidates.length === 0) return null;
      
      // First, try to find parent by ID prefix matching
      const childId = child.id;
      
      // For nodes with parentId tracking (new approach)
      const parentId = (child as any).parentId;
      if (parentId) {
        const exactMatch = candidates.find(c => c.id === parentId);
        if (exactMatch) return exactMatch;
      }
      
      // Fallback: match by ID prefix (e.g., "s4-u1" -> parent "s4")
      if (childId.includes('-')) {
        const baseId = childId.split('-')[0];
        const prefixMatch = candidates.find(c => c.id === baseId || childId.startsWith(c.id + '-'));
        if (prefixMatch) return prefixMatch;
      }
      
      // Last resort: find closest by position (only if we have positions calculated)
      if (Object.keys(positions).length > 0) {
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
      
      // If all else fails, return first candidate (shouldn't happen)
      return candidates[0];
    }

    return (
      <div className="w-full bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 overflow-hidden">
        {/* Header with controls */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-bold text-gray-900">მომწოდებლების ჯაჭვი</h3>
          </div>
          <div className="flex items-center gap-2">
            {/* Zoom controls */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
                className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                disabled={zoom <= 0.5}
              >
                <span className="text-sm font-bold">−</span>
              </button>
              <span className="text-xs font-medium text-gray-600 px-2 min-w-[3rem] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom(Math.min(2, zoom + 0.25))}
                className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                disabled={zoom >= 2}
              >
                <span className="text-sm font-bold">+</span>
              </button>
            </div>
            {/* Expand/Collapse */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
            >
              {isExpanded ? (
                <>
                  <span>დაკეცვა</span>
                </>
              ) : (
                <>
                  <span>გაფართოება</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Diagram container with scroll */}
        <div className="overflow-auto max-h-[600px] p-6">
          <svg 
            viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
            className="w-full"
            preserveAspectRatio="xMidYMid meet"
            style={{ minHeight: `${svgHeight}px` }}
          >
            <defs>
              <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8" fill="#9CA3AF" />
              </marker>
              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2"/>
                <feOffset dx="1" dy="1" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.3"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* connectors */}
            {nodes.map((n) => {
              if (n.level === 1) return null;
              const parent = findParent(n);
              if (!parent) return null;
              const p = positions[parent.id];
              const c = positions[n.id];
              if (!p || !c) return null;
              
              return (
                <line
                  key={`line-${n.id}`}
                  x1={p.x}
                  y1={p.y + nodeHeight / 2}
                  x2={c.x}
                  y2={c.y - nodeHeight / 2}
                  stroke="#cbd5e1"
                  strokeWidth={2}
                  markerEnd="url(#arrow)"
                  className="transition-all duration-300"
                />
              );
            })}

            {/* nodes */}
            {nodes.map((n) => {
              const pos = positions[n.id];
              if (!pos) return null;
              const color = n.level === 1 ? "#ef4444" : n.level === 2 ? "#f97316" : "#06b6d4";
              const fontSize = isExpanded ? 12 : 11;
              
              return (
                <g 
                  key={n.id} 
                  transform={`translate(${pos.x - nodeWidth / 2}, ${pos.y - nodeHeight / 2})`}
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <rect 
                    width={nodeWidth} 
                    height={nodeHeight} 
                    rx={10} 
                    fill="#fff" 
                    stroke={color} 
                    strokeWidth={2} 
                    filter="url(#shadow)"
                  />
                  <rect x={0} y={0} width={6} height={nodeHeight} rx={8} fill={color} />
                  <text 
                    x={12} 
                    y={isExpanded ? 28 : 24} 
                    fontSize={fontSize} 
                    fill="#111827" 
                    fontWeight="500"
                    className="select-none"
                  >
                    {n.name.length > (isExpanded ? 20 : 18) ? n.name.substring(0, isExpanded ? 20 : 18) + '...' : n.name}
                  </text>
                  <circle 
                    cx={nodeWidth - 15} 
                    cy={nodeHeight / 2} 
                    r={10} 
                    fill={color} 
                    opacity={0.2} 
                  />
                  <text 
                    x={nodeWidth - 15} 
                    y={isExpanded ? 30 : 26} 
                    fontSize={isExpanded ? 10 : 9} 
                    fill={color} 
                    textAnchor="middle" 
                    fontWeight="bold"
                    className="select-none"
                  >
                    {n.reliability}%
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              მედია მიმწოდებლები
            </h1>
            <p className="text-xl text-blue-50 max-w-2xl mx-auto">
              დაათვალიერეთ მედია და მათი ინფორმაცია მომწოდებლების ჯაჭვი
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="ძიება მედიის, ქვეყნის ან აღწერის მიხედვით..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-base bg-white shadow-md"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Media List */}
          <div className="lg:col-span-2 space-y-4">
            {loading && (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <p className="mt-4 text-gray-600">იტვირთება...</p>
              </div>
            )}

            {!loading && filteredMedias.length === 0 && (
              <div className="bg-white rounded-xl shadow-md p-12 text-center border border-gray-200">
                <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-lg text-gray-600">მედია არ მოიძებნა</p>
                <p className="text-sm text-gray-500 mt-2">სცადეთ სხვა ძიების კრიტერიუმები</p>
              </div>
            )}

            {!loading && filteredMedias.map((media, index) => (
              <article
                key={media.id}
                ref={(el) => {
                  if (el) {
                    itemRefs.current.set(media.id, el as HTMLElement);
                  } else {
                    itemRefs.current.delete(media.id);
                  }
                }}
                onClick={() => setSelected(media)}
                className={`bg-white rounded-xl shadow-md border-2 transition-all duration-300 cursor-pointer hover:shadow-lg transform hover:-translate-y-1 ${
                  selected?.id === media.id
                    ? "border-blue-500 shadow-xl scale-[1.02]"
                    : "border-gray-200 hover:border-blue-300"
                } ${
                  visibleItems.has(media.id)
                    ? "opacity-100 translate-y-0 scale-100 animate-popup"
                    : "opacity-0 translate-y-10 scale-95"
                }`}
                style={{
                  transitionDelay: visibleItems.has(media.id) ? `${Math.min(index, 10) * 0.1}s` : "0s",
                }}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                      {getMediaIcon(media.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {media.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{media.country}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                            {media.primarySources.length} წყარო
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {media.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                          წყაროები
                        </span>
                        {media.primarySources.map((source, idx) => (
                          <span
                            key={source.id}
                            className={`text-xs px-2 py-1 rounded-full ${getReliabilityColor(source.reliability)}`}
                          >
                            {source.name} ({source.reliability}%)
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar - Details Panel */}
          <aside className="lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)]">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sticky top-8 space-y-6">
              {selected ? (
                <>
                  {/* Header */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                        {getMediaIcon(selected.name)}
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">{selected.name}</h2>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Globe className="w-4 h-4" />
                          {selected.country}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{selected.description}</p>
                  </div>

                  {/* Primary Sources */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-blue-600" />
                      პირველადი წყაროები
                    </h3>
                    <div className="space-y-3">
                      {selected.primarySources.map((source) => (
                        <div
                          key={source.id}
                          className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 transition-all"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-gray-900">{source.name}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${getReliabilityColor(source.reliability)}`}>
                              {source.reliability}%
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="capitalize">{source.type}</span>
                            <span>•</span>
                            <span>{getReliabilityBadge(source.reliability)} საიმედოობა</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chain Diagram */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-orange-600" />
                      მომწოდებლების ჯაჭვი
                    </h3>
                    <Diagram nodes={chain} />
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    <Link
                      href={`/medias/${selected.id}`}
                      className="block w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl text-center font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                    >
                      <div className="flex items-center justify-center gap-2">
                        დეტალურად ნახვა
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </Link>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">აირჩიეთ მედია ჩამონათვალიდან</p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
