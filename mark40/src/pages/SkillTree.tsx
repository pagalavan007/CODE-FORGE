import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// ─── DATA ────────────────────────────────────────────────────────────────────

type NodeStatus = 'available' | 'coming-soon' | 'locked';

interface SkillNode {
  id: string;
  label: string;
  icon: string;
  color: string;
  glow: string;
  status: NodeStatus;
  description: string;
  levels: number;
  path?: string; // route or href
  children?: string[]; // ids of child nodes
}

const NODES: Record<string, SkillNode> = {
  root: {
    id: 'root',
    label: 'CodeForge',
    icon: '⚡',
    color: '#22d3ee',
    glow: '#22d3ee',
    status: 'available',
    description: 'Your journey begins here. Choose a language path and start building real skills.',
    levels: 0,
    children: ['python', 'c', 'frontend', 'java'],
  },
  python: {
    id: 'python',
    label: 'Python',
    icon: '🐍',
    color: '#22d3ee',
    glow: '#22d3ee',
    status: 'available',
    description: 'From basics to AI Challenge — 7 levels of Python mastery including industry projects and an AI-generated Level 8.',
    levels: 7,
    path: '/dashboard',
    children: ['data-science', 'backend', 'automation'],
  },
  c: {
    id: 'c',
    label: 'C Language',
    icon: '⚙️',
    color: '#14b8a6',
    glow: '#14b8a6',
    status: 'available',
    description: 'Low-level mastery: memory, pointers, systems programming — 7 levels including an AI-generated Level 8 challenge.',
    levels: 7,
    path: '/dashboard',
    children: ['embedded', 'os-dev'],
  },
  frontend: {
    id: 'frontend',
    label: 'Frontend',
    icon: '🌐',
    color: '#f472b6',
    glow: '#f472b6',
    status: 'available',
    description: 'HTML, CSS, and JavaScript — build real web UIs across 3 focused levels.',
    levels: 3,
    path: '/dashboard',
    children: ['react', 'ux-design'],
  },
  java: {
    id: 'java',
    label: 'Java',
    icon: '☕',
    color: '#f59e0b',
    glow: '#f59e0b',
    status: 'coming-soon',
    description: 'Enterprise Java, OOP, Spring Boot and backend architecture. Coming soon.',
    levels: 6,
    children: ['android', 'spring'],
  },
  // ── Career Paths (coming soon) ──
  'data-science': {
    id: 'data-science',
    label: 'Data Science',
    icon: '📊',
    color: '#6366f1',
    glow: '#6366f1',
    status: 'coming-soon',
    description: 'NumPy, Pandas, ML models, and data storytelling. Career path coming soon.',
    levels: 8,
  },
  backend: {
    id: 'backend',
    label: 'Backend Dev',
    icon: '🖥️',
    color: '#10b981',
    glow: '#10b981',
    status: 'coming-soon',
    description: 'APIs, databases, authentication, deployment. Full backend career track.',
    levels: 8,
  },
  automation: {
    id: 'automation',
    label: 'Automation & DevOps',
    icon: '🤖',
    color: '#8b5cf6',
    glow: '#8b5cf6',
    status: 'coming-soon',
    description: 'Scripting, CI/CD, cloud tools, and infrastructure automation.',
    levels: 6,
  },
  embedded: {
    id: 'embedded',
    label: 'Embedded Systems',
    icon: '🔌',
    color: '#f97316',
    glow: '#f97316',
    status: 'coming-soon',
    description: 'Microcontrollers, RTOS, hardware interfaces and firmware development.',
    levels: 6,
  },
  'os-dev': {
    id: 'os-dev',
    label: 'OS & Systems',
    icon: '🧠',
    color: '#ef4444',
    glow: '#ef4444',
    status: 'coming-soon',
    description: 'Kernel concepts, process management, concurrency and systems design.',
    levels: 6,
  },
  react: {
    id: 'react',
    label: 'React & SPA',
    icon: '⚛️',
    color: '#38bdf8',
    glow: '#38bdf8',
    status: 'coming-soon',
    description: 'React ecosystem, state management, performance and modern frontend architecture.',
    levels: 8,
  },
  'ux-design': {
    id: 'ux-design',
    label: 'UX Engineering',
    icon: '🎨',
    color: '#e879f9',
    glow: '#e879f9',
    status: 'coming-soon',
    description: 'Design systems, accessibility, animations and production-grade UI craft.',
    levels: 6,
  },
  android: {
    id: 'android',
    label: 'Android Dev',
    icon: '📱',
    color: '#84cc16',
    glow: '#84cc16',
    status: 'coming-soon',
    description: 'Android apps with Java, Jetpack, and Google Play deployment.',
    levels: 8,
  },
  spring: {
    id: 'spring',
    label: 'Spring Boot',
    icon: '🌱',
    color: '#22c55e',
    glow: '#22c55e',
    status: 'coming-soon',
    description: 'Enterprise REST APIs, Spring Security, microservices and cloud deployment.',
    levels: 8,
  },
};

// ─── TREE LAYOUT (x, y positions in SVG space) ────────────────────────────

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  // Row 0 — root
  root:          { x: 500, y: 60 },
  // Row 1 — languages
  python:        { x: 200, y: 210 },
  c:             { x: 430, y: 210 },
  frontend:      { x: 660, y: 210 },
  java:          { x: 880, y: 210 },
  // Row 2 — career paths
  'data-science': { x: 80,  y: 390 },
  backend:        { x: 240, y: 390 },
  automation:     { x: 380, y: 390 },
  embedded:       { x: 520, y: 390 },
  'os-dev':       { x: 640, y: 390 },
  react:          { x: 760, y: 390 },
  'ux-design':    { x: 880, y: 390 },
  android:        { x: 960, y: 390 },
  spring:         { x: 800, y: 390 },
};

// Edges to draw
const EDGES: Array<[string, string]> = [
  ['root', 'python'], ['root', 'c'], ['root', 'frontend'], ['root', 'java'],
  ['python', 'data-science'], ['python', 'backend'], ['python', 'automation'],
  ['c', 'embedded'], ['c', 'os-dev'],
  ['frontend', 'react'], ['frontend', 'ux-design'],
  ['java', 'android'], ['java', 'spring'],
];

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function SkillTree() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    setMounted(true);
    // Auto-select root on load
    setTimeout(() => setSelected('root'), 400);
  }, []);

  const selectedNode = selected ? NODES[selected] : null;

  function handleNodeClick(id: string) {
    const node = NODES[id];
    if (node.status === 'available' && node.path) {
      setSelected(id);
    } else {
      setSelected(id);
    }
  }

  function renderEdge(fromId: string, toId: string, i: number) {
    const from = NODE_POSITIONS[fromId];
    const to = NODE_POSITIONS[toId];
    if (!from || !to) return null;
    const fromNode = NODES[fromId];
    const toNode = NODES[toId];
    const isHighlighted = hovered === fromId || hovered === toId || selected === fromId || selected === toId;
    const strokeColor = isHighlighted
      ? (fromNode?.color || '#22d3ee')
      : '#1e293b';

    // Bezier curve
    const midY = (from.y + to.y) / 2;
    const d = `M${from.x},${from.y} C${from.x},${midY} ${to.x},${midY} ${to.x},${to.y}`;

    return (
      <g key={`${fromId}-${toId}`}>
        <path
          d={d}
          fill="none"
          stroke={strokeColor}
          strokeWidth={isHighlighted ? 2 : 1}
          strokeDasharray={toNode?.status === 'coming-soon' ? '6 4' : undefined}
          opacity={isHighlighted ? 0.9 : 0.35}
          style={{ transition: 'all 0.3s ease' }}
        />
        {/* animated particle on highlighted edges */}
        {isHighlighted && toNode?.status !== 'coming-soon' && (
          <circle r="3" fill={fromNode?.color || '#22d3ee'} opacity="0.8">
            <animateMotion dur="1.4s" repeatCount="indefinite" path={d} />
          </circle>
        )}
      </g>
    );
  }

  function renderNode(id: string, index: number) {
    const node = NODES[id];
    const pos = NODE_POSITIONS[id];
    if (!node || !pos) return null;

    const isHovered = hovered === id;
    const isSelected = selected === id;
    const isRoot = id === 'root';
    const r = isRoot ? 40 : id === 'python' || id === 'c' || id === 'frontend' || id === 'java' ? 34 : 26;
    const isActive = isHovered || isSelected;

    return (
      <g
        key={id}
        style={{ cursor: 'pointer' }}
        onMouseEnter={() => setHovered(id)}
        onMouseLeave={() => setHovered(null)}
        onClick={() => handleNodeClick(id)}
      >
        {/* Glow ring */}
        {isActive && (
          <circle
            cx={pos.x} cy={pos.y} r={r + 12}
            fill="none"
            stroke={node.color}
            strokeWidth="1"
            opacity="0.3"
          >
            <animate attributeName="r" values={`${r + 8};${r + 16};${r + 8}`} dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.3;0.1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
        )}

        {/* Node background */}
        <circle
          cx={pos.x} cy={pos.y} r={r}
          fill={node.status === 'coming-soon' ? '#0d1424' : '#0a0f1e'}
          stroke={node.color}
          strokeWidth={isActive ? 2.5 : node.status === 'coming-soon' ? 1 : 1.5}
          opacity={node.status === 'coming-soon' ? 0.5 : 1}
          style={{ transition: 'all 0.25s ease', filter: isActive ? `drop-shadow(0 0 10px ${node.glow}60)` : undefined }}
        />

        {/* Icon */}
        <text
          x={pos.x} y={pos.y + 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={isRoot ? 22 : id === 'python' || id === 'c' || id === 'frontend' || id === 'java' ? 18 : 14}
          opacity={node.status === 'coming-soon' ? 0.45 : 1}
        >
          {node.icon}
        </text>

        {/* Label */}
        <text
          x={pos.x}
          y={pos.y + r + 16}
          textAnchor="middle"
          fontSize={isRoot ? 11 : id === 'python' || id === 'c' || id === 'frontend' || id === 'java' ? 10 : 9}
          fontFamily="'Orbitron', sans-serif"
          fontWeight="700"
          fill={node.status === 'coming-soon' ? '#475569' : node.color}
          letterSpacing="0.5"
          style={{ transition: 'fill 0.2s' }}
        >
          {node.label.length > 12 ? node.label.slice(0, 11) + '…' : node.label}
        </text>

        {/* Coming soon badge */}
        {node.status === 'coming-soon' && (
          <g>
            <rect
              x={pos.x - 18} y={pos.y - r - 16}
              width="36" height="12"
              rx="4"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth="0.5"
            />
            <text
              x={pos.x} y={pos.y - r - 7}
              textAnchor="middle"
              fontSize="6"
              fontFamily="'Fira Code', monospace"
              fill="#64748b"
              letterSpacing="0.3"
            >
              SOON
            </text>
          </g>
        )}
      </g>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: '#020617',
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Fira+Code:wght@400;500&family=DM+Sans:wght@400;500;600;700&display=swap');
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0f1e; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 99px; }
      `}</style>

      {/* ── TOPBAR ── */}
      <nav style={{
        background: 'rgba(10,15,30,0.95)',
        borderBottom: '1px solid #ffffff0d',
        padding: '14px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/dashboard" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            color: '#64748b', textDecoration: 'none', fontSize: '0.78rem',
            border: '1px solid #1e293b', padding: '5px 12px', borderRadius: 8,
            transition: 'all 0.2s',
          }}>
            ← Dashboard
          </Link>
          <div style={{ width: 1, height: 20, background: '#1e293b' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '0.7rem', fontFamily: 'Orbitron', fontWeight: 900, color: '#22d3ee', letterSpacing: 2 }}>
              ⚡ CodeForge
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontSize: '0.65rem', fontFamily: 'Orbitron', fontWeight: 700,
            background: 'linear-gradient(135deg, #22d3ee22, #8b5cf622)',
            border: '1px solid #22d3ee30',
            color: '#22d3ee', padding: '4px 12px', borderRadius: 99, letterSpacing: 2,
          }}>
            SKILL TREE
          </span>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{ padding: '28px 28px 0', maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 style={{
            fontFamily: 'Orbitron', fontWeight: 900, fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
            color: '#f1f5f9', margin: 0, marginBottom: 6, letterSpacing: 1,
          }}>
            SKILL TREE
          </h1>
          <p style={{ color: '#475569', fontSize: '0.82rem', fontFamily: 'Fira Code', margin: 0 }}>
            All languages &amp; career paths — click any node to explore
          </p>
        </motion.div>
      </div>

      {/* ── LEGEND ── */}
      <div style={{ padding: '14px 28px 0', maxWidth: 1100, margin: '0 auto', width: '100%', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {[
          { color: '#22d3ee', label: 'Available Now', dash: false },
          { color: '#475569', label: 'Coming Soon', dash: true },
        ].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="28" height="10">
              <line x1="2" y1="5" x2="26" y2="5"
                stroke={l.color} strokeWidth="1.5"
                strokeDasharray={l.dash ? '5 3' : undefined} />
            </svg>
            <span style={{ fontSize: '0.68rem', color: '#64748b', fontFamily: 'Fira Code' }}>{l.label}</span>
          </div>
        ))}
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        maxWidth: 1100,
        margin: '0 auto',
        width: '100%',
        padding: '16px 28px 32px',
      }}>

        {/* SVG TREE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            background: '#0a0f1e',
            border: '1px solid #0f172a',
            borderRadius: 16,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* background grid */}
          <svg
            width="100%" height="0"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff04" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          <div style={{ overflowX: 'auto', overflowY: 'hidden' }}>
            <svg
              ref={svgRef}
              viewBox="0 0 1040 500"
              width="1040"
              height="500"
              style={{ display: 'block', minWidth: 700 }}
            >
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {/* Edges */}
              {mounted && EDGES.map(([from, to], i) => renderEdge(from, to, i))}

              {/* Nodes */}
              {mounted && Object.keys(NODES).map((id, i) => renderNode(id, i))}
            </svg>
          </div>
        </motion.div>

        {/* ── DETAIL PANEL ── */}
        <AnimatePresence mode="wait">
          {selectedNode && (
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22 }}
              style={{
                marginTop: 16,
                background: '#0a0f1e',
                border: `1px solid ${selectedNode.color}25`,
                borderRadius: 14,
                padding: '20px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 16,
                boxShadow: `0 0 40px ${selectedNode.glow}10`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                {/* Icon bubble */}
                <div style={{
                  width: 52, height: 52, borderRadius: 12,
                  background: `${selectedNode.color}12`,
                  border: `1px solid ${selectedNode.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.6rem', flexShrink: 0,
                }}>
                  {selectedNode.icon}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{
                      fontFamily: 'Orbitron', fontWeight: 900, fontSize: '0.95rem',
                      color: selectedNode.color,
                    }}>
                      {selectedNode.label}
                    </span>
                    {selectedNode.status === 'coming-soon' && (
                      <span style={{
                        fontSize: '0.6rem', fontFamily: 'Fira Code', fontWeight: 700,
                        background: '#1e293b', color: '#64748b',
                        border: '1px solid #334155', padding: '2px 8px', borderRadius: 99,
                        letterSpacing: 1,
                      }}>
                        COMING SOON
                      </span>
                    )}
                    {selectedNode.levels > 0 && selectedNode.status === 'available' && (
                      <span style={{
                        fontSize: '0.6rem', fontFamily: 'Fira Code',
                        background: `${selectedNode.color}15`,
                        color: selectedNode.color,
                        border: `1px solid ${selectedNode.color}30`,
                        padding: '2px 8px', borderRadius: 99, letterSpacing: 0.5,
                      }}>
                        {selectedNode.levels} LEVELS
                      </span>
                    )}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b', lineHeight: 1.55, maxWidth: 520 }}>
                    {selectedNode.description}
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div style={{ flexShrink: 0 }}>
                {selectedNode.status === 'available' && selectedNode.path && (
                  <Link
                    to={selectedNode.path}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      background: selectedNode.color,
                      color: '#000',
                      padding: '10px 22px',
                      borderRadius: 9,
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      textDecoration: 'none',
                      fontFamily: "'DM Sans', sans-serif",
                      transition: 'opacity 0.2s',
                      boxShadow: `0 0 20px ${selectedNode.glow}30`,
                    }}
                  >
                    🚀 Go to Path
                  </Link>
                )}
                {selectedNode.status === 'coming-soon' && (
                  <div style={{
                    padding: '10px 22px',
                    borderRadius: 9,
                    border: '1px solid #1e293b',
                    color: '#475569',
                    fontSize: '0.78rem',
                    fontFamily: 'Fira Code',
                  }}>
                    🔒 Unlocking soon
                  </div>
                )}
                {selected === 'root' && (
                  <Link
                    to="/dashboard"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 7,
                      background: '#22d3ee',
                      color: '#000',
                      padding: '10px 22px',
                      borderRadius: 9,
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      textDecoration: 'none',
                    }}
                  >
                    ⚡ Open Dashboard
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── BOTTOM GRID: quick stats ── */}
        <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 10 }}>
          {[
            { label: 'Languages Available', value: '3', icon: '🗣️', color: '#22d3ee' },
            { label: 'Languages Coming', value: '1+', icon: '🔒', color: '#f59e0b' },
            { label: 'Career Paths', value: '9', icon: '🛤️', color: '#8b5cf6' },
            { label: 'Total Levels', value: '23+', icon: '🏆', color: '#10b981' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: '#0a0f1e',
              border: '1px solid #0f172a',
              borderRadius: 10,
              padding: '14px 16px',
            }}>
              <div style={{ fontSize: '1.2rem', marginBottom: 4 }}>{stat.icon}</div>
              <div style={{ fontFamily: 'Orbitron', fontWeight: 900, fontSize: '1.3rem', color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '0.67rem', color: '#475569', fontFamily: 'Fira Code', marginTop: 2 }}>{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
