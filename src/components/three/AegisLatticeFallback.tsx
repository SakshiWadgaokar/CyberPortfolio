import React from "react";

export interface AegisLatticeFallbackProps {
  className?: string;
}

interface NodePoint {
  x: number;
  y: number;
  accent?: boolean;
  r: number;
}

const OUTER_RING_NODES: readonly NodePoint[] = [
  { x: 220, y: 48, r: 3.5, accent: true },
  { x: 325, y: 80, r: 2.5 },
  { x: 382, y: 162, r: 2.5 },
  { x: 386, y: 266, r: 3.5, accent: true },
  { x: 332, y: 354, r: 2.5 },
  { x: 228, y: 394, r: 2.5 },
  { x: 120, y: 362, r: 3.5, accent: true },
  { x: 60, y: 274, r: 2.5 },
  { x: 56, y: 170, r: 2.5 },
  { x: 114, y: 82, r: 3.5, accent: true },
];

const OUTER_RING_LINKS: readonly (readonly [number, number])[] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 9],
  [9, 0],
  [0, 2],
  [3, 5],
  [6, 8],
  [9, 1],
];

const SHELL_SPOKES: readonly { x1: number; y1: number; x2: number; y2: number }[] = [
  { x1: 220, y1: 48, x2: 220, y2: 100 },
  { x1: 325, y1: 80, x2: 324, y2: 160 },
  { x1: 382, y1: 162, x2: 324, y2: 160 },
  { x1: 386, y1: 266, x2: 324, y2: 280 },
  { x1: 332, y1: 354, x2: 324, y2: 280 },
  { x1: 228, y1: 394, x2: 220, y2: 340 },
  { x1: 120, y1: 362, x2: 116, y2: 280 },
  { x1: 60, y1: 274, x2: 116, y2: 280 },
  { x1: 56, y1: 170, x2: 116, y2: 160 },
  { x1: 114, y1: 82, x2: 116, y2: 160 },
];

export function AegisLatticeFallback({ className }: AegisLatticeFallbackProps) {
  return (
    <div
      aria-hidden="true"
      className={
        className
          ? `relative flex h-full w-full items-center justify-center ${className}`
          : "relative flex h-full w-full items-center justify-center"
      }
    >
      <svg
        viewBox="0 0 440 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full max-w-[440px]"
        role="presentation"
      >
        <defs>
          <radialGradient id="aegis-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.28" />
            <stop offset="58%" stopColor="var(--accent-primary)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--bg-base)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ambient editorial halo */}
        <circle cx="220" cy="220" r="196" fill="url(#aegis-halo)" />

        {/* Subtle geometric orbital rings */}
        <ellipse
          cx="220"
          cy="220"
          rx="186"
          ry="74"
          transform="rotate(-24 220 220)"
          stroke="var(--accent-primary)"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
        <ellipse
          cx="220"
          cy="220"
          rx="192"
          ry="62"
          transform="rotate(34 220 220)"
          stroke="var(--text-primary)"
          strokeOpacity="0.16"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />
        <circle
          cx="220"
          cy="220"
          r="172"
          stroke="var(--text-primary)"
          strokeOpacity="0.12"
          strokeWidth="0.85"
        />

        {/* Sparse outer encrypted lattice edges */}
        <g stroke="var(--text-primary)" strokeOpacity="0.18" strokeWidth="0.9">
          {OUTER_RING_LINKS.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={OUTER_RING_NODES[a].x}
              y1={OUTER_RING_NODES[a].y}
              x2={OUTER_RING_NODES[b].x}
              y2={OUTER_RING_NODES[b].y}
            />
          ))}
          {SHELL_SPOKES.map((spoke, index) => (
            <line
              key={`spoke-${index}`}
              x1={spoke.x1}
              y1={spoke.y1}
              x2={spoke.x2}
              y2={spoke.y2}
            />
          ))}
        </g>

        {/* Outer icosahedral defense wireframe shell */}
        <g stroke="var(--accent-primary)" strokeOpacity="0.62" strokeWidth="1.15" strokeLinejoin="round">
          <polygon points="220,100 324,160 324,280 220,340 116,280 116,160" />
          <polygon points="220,100 324,160 220,152" strokeOpacity="0.32" />
          <polygon points="220,100 116,160 220,152" strokeOpacity="0.32" />
          <polygon points="220,340 324,280 220,288" strokeOpacity="0.32" />
          <polygon points="220,340 116,280 220,288" strokeOpacity="0.32" />
          <line x1="220" y1="100" x2="220" y2="128" strokeOpacity="0.4" />
          <line x1="324" y1="160" x2="298" y2="175" strokeOpacity="0.4" />
          <line x1="324" y1="280" x2="298" y2="265" strokeOpacity="0.4" />
          <line x1="220" y1="340" x2="220" y2="312" strokeOpacity="0.4" />
          <line x1="116" y1="280" x2="142" y2="265" strokeOpacity="0.4" />
          <line x1="116" y1="160" x2="142" y2="175" strokeOpacity="0.4" />
        </g>

        {/* Faceted matte core shield */}
        <g stroke="var(--text-primary)" strokeOpacity="0.18" strokeWidth="0.85" strokeLinejoin="round">
          <polygon points="220,128 298,175 220,204" fill="var(--bg-surface-solid)" fillOpacity="0.95" />
          <polygon points="220,128 142,175 220,204" fill="var(--bg-surface-solid)" fillOpacity="0.82" />
          <polygon points="142,175 142,265 182,222" fill="var(--accent-soft)" fillOpacity="0.72" />
          <polygon points="142,175 220,204 182,222" fill="var(--bg-surface-solid)" fillOpacity="0.88" />
          <polygon points="298,175 298,265 258,222" fill="var(--accent-soft)" fillOpacity="0.46" />
          <polygon points="298,175 220,204 258,222" fill="var(--bg-surface-solid)" fillOpacity="0.72" />
          <polygon points="220,204 258,222 220,256" fill="var(--accent-soft)" fillOpacity="0.58" />
          <polygon points="220,204 182,222 220,256" fill="var(--bg-surface-solid)" fillOpacity="0.76" />
          <polygon points="142,265 182,222 220,256" fill="var(--accent-soft)" fillOpacity="0.62" />
          <polygon points="298,265 258,222 220,256" fill="var(--border-subtle)" fillOpacity="0.58" />
          <polygon points="142,265 220,256 220,312" fill="var(--accent-soft)" fillOpacity="0.48" />
          <polygon points="298,265 220,256 220,312" fill="var(--border-subtle)" fillOpacity="0.66" />
        </g>

        {/* Inner keystone shield mark */}
        <polygon
          points="220,192 240,204 240,228 220,242 200,228 200,204"
          fill="var(--accent-soft)"
          fillOpacity="0.85"
          stroke="var(--accent-primary)"
          strokeOpacity="0.72"
          strokeWidth="1"
        />
        <circle cx="220" cy="217" r="3.2" fill="var(--accent-primary)" />

        {/* Outer encrypted node vertices */}
        <g>
          {OUTER_RING_NODES.map((node, index) => (
            <g key={`node-${index}`}>
              {node.accent ? (
                <>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.r + 4.5}
                    fill="var(--accent-primary)"
                    fillOpacity="0.18"
                  />
                  <circle cx={node.x} cy={node.y} r={node.r} fill="var(--accent-primary)" />
                </>
              ) : (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill="var(--text-primary)"
                  fillOpacity="0.62"
                />
              )}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

export default AegisLatticeFallback;
