import type { ProjectId } from "@/data/portfolio";

interface ProjectSchematicProps {
  projectId: ProjectId;
  title: string;
  compact?: boolean;
}

const PROJECT_META: Record<
  ProjectId,
  { code: string; summary: string }
> = {
  aegisx: {
    code: "AEGISX",
    summary:
      "Three-stage architectural flow from HTTP/HTTPS ingress through ML attack classification to policy and reputation enforcement.",
  },
  "android-malware-classification": {
    code: "APK-ML",
    summary:
      "Three-stage static pipeline from 444 APK samples across 317 malware families through feature extraction to family classification.",
  },
  "sca-ueba": {
    code: "UEBA",
    summary:
      "Three-stage behavioural analytics flow from database activity stream through baseline profiling to anomaly signal detection.",
  },
  "llm-soc-analyst": {
    code: "SOC-AI",
    summary:
      "Three-stage academic SOC prototype from SIEM alerts and logs through LLM-assisted triage to L1 incident response support.",
  },
  "master-vapt-tool": {
    code: "VAPT",
    summary:
      "Three-stage centralized testing utility from reconnaissance and enumeration through vulnerability identification to risk reporting.",
  },
  "neuro-symbolic-forensics": {
    code: "NS-KG",
    summary:
      "Three-stage ongoing research methodology from forensic evidence through cognitive cyber graphs to explainable attack reconstruction.",
  },
};

function AegisXSvg({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 640 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`grid-${uid}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            stroke="var(--border-subtle)"
            strokeWidth="0.65"
            strokeOpacity="0.65"
          />
        </pattern>
        <marker
          id={`arrow-${uid}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 1 1.5 L 8.5 5 L 1 8.5"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
        <marker
          id={`arrow-accent-${uid}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 1 1.5 L 8.5 5 L 1 8.5"
            stroke="var(--accent-primary)"
            strokeWidth="1.35"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      {/* Architectural blueprint grid */}
      <rect width="640" height="268" fill={`url(#grid-${uid})`} />

      {/* Outer subtle coordinate frame */}
      <line x1="28" y1="36" x2="612" y2="36" stroke="var(--border-subtle)" strokeWidth="1" />
      <text
        x="32"
        y="26"
        fill="var(--text-muted)"
        fontSize="9"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1.4"
      >
        FLOW // REQUEST INSPECTION PIPELINE
      </text>
      <text
        x="608"
        y="26"
        textAnchor="end"
        fill="var(--text-muted)"
        fontSize="9"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1.2"
      >
        03 STAGES
      </text>

      {/* Subtle incoming packet hairlines */}
      <g stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 4">
        <line x1="8" y1="114" x2="36" y2="114" />
        <line x1="14" y1="138" x2="36" y2="138" />
        <line x1="8" y1="162" x2="36" y2="162" />
      </g>
      <circle cx="14" cy="138" r="2.2" fill="var(--border-strong)" />

      {/* Subtle shield outline behind center node */}
      <path
        d="M 320 58 L 382 80 L 382 142 C 382 183 356 208 320 222 C 284 208 258 183 258 142 L 258 80 Z"
        stroke="var(--accent-primary)"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        fill="var(--accent-soft)"
        fillOpacity="0.32"
      />
      <path
        d="M 320 68 L 372 86 L 372 140 C 372 175 350 197 320 210 C 290 197 268 175 268 140 L 268 86 Z"
        stroke="var(--accent-primary)"
        strokeOpacity="0.18"
        strokeWidth="0.9"
        strokeDasharray="4 4"
        fill="none"
      />

      {/* Connectors */}
      <line
        x1="196"
        y1="138"
        x2="236"
        y2="138"
        stroke="var(--text-muted)"
        strokeWidth="1.35"
        markerEnd={`url(#arrow-${uid})`}
      />
      <line
        x1="402"
        y1="138"
        x2="442"
        y2="138"
        stroke="var(--accent-primary)"
        strokeWidth="1.45"
        markerEnd={`url(#arrow-accent-${uid})`}
      />

      {/* Secondary telemetry hairline underneath */}
      <path
        d="M 116 184 L 116 218 L 524 218 L 524 186"
        stroke="var(--border-subtle)"
        strokeWidth="1"
        strokeDasharray="3 4"
        fill="none"
      />
      <rect
        x="266"
        y="209"
        width="108"
        height="18"
        rx="9"
        fill="var(--bg-surface-solid)"
        stroke="var(--border-subtle)"
        strokeWidth="0.9"
      />
      <text
        x="320"
        y="221"
        textAnchor="middle"
        fill="var(--text-muted)"
        fontSize="8.2"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="0.9"
      >
        GEOIP / ABUSEIPDB
      </text>

      {/* Node 01: HTTP/HTTPS Ingress */}
      <g>
        <rect
          x="36"
          y="92"
          width="160"
          height="92"
          rx="12"
          fill="var(--bg-surface-solid)"
          stroke="var(--border-strong)"
          strokeWidth="1.15"
        />
        <text
          x="52"
          y="112"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          01 / INGRESS
        </text>
        <text
          x="52"
          y="136"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          HTTP/HTTPS
        </text>
        <text
          x="52"
          y="153"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Ingress
        </text>
        <line x1="52" y1="168" x2="148" y2="168" stroke="var(--border-subtle)" strokeWidth="1" />
        <line x1="52" y1="173" x2="120" y2="173" stroke="var(--border-subtle)" strokeWidth="1" />
      </g>

      {/* Node 02: ML Attack Classifier (Violet Accent Node) */}
      <g>
        <rect
          x="238"
          y="88"
          width="164"
          height="100"
          rx="14"
          fill="var(--bg-surface-solid)"
          stroke="var(--accent-primary)"
          strokeWidth="1.6"
        />
        <circle cx="382" cy="108" r="4" fill="var(--accent-primary)" />
        <circle cx="382" cy="108" r="7.5" stroke="var(--accent-primary)" strokeOpacity="0.32" strokeWidth="1" />
        <text
          x="254"
          y="111"
          fill="var(--accent-text)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          02 / ENGINE
        </text>
        <text
          x="254"
          y="136"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          ML Attack
        </text>
        <text
          x="254"
          y="154"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Classifier
        </text>
        <rect x="254" y="167" width="84" height="10" rx="5" fill="var(--accent-soft)" />
        <rect x="254" y="167" width="52" height="10" rx="5" fill="var(--accent-primary)" fillOpacity="0.38" />
      </g>

      {/* Node 03: Policy & Reputation */}
      <g>
        <rect
          x="444"
          y="92"
          width="160"
          height="92"
          rx="12"
          fill="var(--bg-surface-solid)"
          stroke="var(--text-primary)"
          strokeWidth="1.15"
        />
        <text
          x="460"
          y="112"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          03 / ENFORCE
        </text>
        <text
          x="460"
          y="136"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Policy &amp;
        </text>
        <text
          x="460"
          y="153"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Reputation
        </text>
        <line x1="460" y1="168" x2="564" y2="168" stroke="var(--border-subtle)" strokeWidth="1" />
        <circle cx="578" cy="168" r="3" fill="var(--badge-success-text)" fillOpacity="0.7" />
        <line x1="460" y1="173" x2="540" y2="173" stroke="var(--border-subtle)" strokeWidth="1" />
      </g>

      {/* Subtle outgoing vector */}
      <g stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 4">
        <line x1="604" y1="138" x2="632" y2="138" />
      </g>
    </svg>
  );
}

function AndroidMalwareSvg({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 640 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`grid-${uid}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            stroke="var(--border-subtle)"
            strokeWidth="0.65"
            strokeOpacity="0.65"
          />
        </pattern>
        <marker
          id={`arrow-${uid}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 1 1.5 L 8.5 5 L 1 8.5"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
        <marker
          id={`arrow-accent-${uid}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 1 1.5 L 8.5 5 L 1 8.5"
            stroke="var(--accent-primary)"
            strokeWidth="1.35"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      <rect width="640" height="268" fill={`url(#grid-${uid})`} />

      <line x1="28" y1="36" x2="612" y2="36" stroke="var(--border-subtle)" strokeWidth="1" />
      <text
        x="32"
        y="26"
        fill="var(--text-muted)"
        fontSize="9"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1.4"
      >
        PIPELINE // STATIC APK ANALYSIS (2018–2022)
      </text>
      <text
        x="608"
        y="26"
        textAnchor="end"
        fill="var(--text-muted)"
        fontSize="9"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1.2"
      >
        ISOLATED LAB
      </text>

      {/* Stacked geometric package layers behind Node 01 */}
      <rect
        x="48"
        y="80"
        width="148"
        height="90"
        rx="12"
        fill="var(--bg-base)"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />
      <rect
        x="42"
        y="86"
        width="154"
        height="90"
        rx="12"
        fill="var(--bg-base)"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />

      {/* Connectors */}
      <line
        x1="196"
        y1="138"
        x2="236"
        y2="138"
        stroke="var(--text-muted)"
        strokeWidth="1.35"
        markerEnd={`url(#arrow-${uid})`}
      />
      <line
        x1="402"
        y1="138"
        x2="442"
        y2="138"
        stroke="var(--accent-primary)"
        strokeWidth="1.45"
        markerEnd={`url(#arrow-accent-${uid})`}
      />

      {/* Node 01: 444 APKs / 317 Families */}
      <g>
        <rect
          x="36"
          y="92"
          width="160"
          height="92"
          rx="12"
          fill="var(--bg-surface-solid)"
          stroke="var(--border-strong)"
          strokeWidth="1.15"
        />
        <text
          x="52"
          y="112"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          01 / CORPUS
        </text>
        <text
          x="52"
          y="136"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          444 APKs /
        </text>
        <text
          x="52"
          y="153"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          317 Families
        </text>
        <text
          x="52"
          y="172"
          fill="var(--text-muted)"
          fontSize="8.5"
          fontFamily="var(--font-mono), monospace"
        >
          DATASET: 2018–2022
        </text>
      </g>

      {/* Node 02: Static Feature Extractor */}
      <g>
        <rect
          x="238"
          y="86"
          width="164"
          height="104"
          rx="14"
          fill="var(--bg-surface-solid)"
          stroke="var(--accent-primary)"
          strokeWidth="1.6"
        />
        {/* Crisp geometric layer bars icon */}
        <path
          d="M 371 104 L 383 98 L 395 104 L 383 110 Z"
          stroke="var(--accent-primary)"
          strokeWidth="1.1"
          fill="var(--accent-soft)"
        />
        <path
          d="M 371 110 L 383 116 L 395 110"
          stroke="var(--accent-primary)"
          strokeWidth="1.1"
          fill="none"
        />
        <text
          x="254"
          y="111"
          fill="var(--accent-text)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          02 / EXTRACT
        </text>
        <text
          x="254"
          y="136"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Static Feature
        </text>
        <text
          x="254"
          y="154"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Extractor
        </text>
        {/* Minimal feature matrix indicator */}
        <g fill="var(--accent-primary)">
          <rect x="254" y="168" width="12" height="6" rx="2" fillOpacity="0.8" />
          <rect x="270" y="168" width="18" height="6" rx="2" fillOpacity="0.4" />
          <rect x="292" y="168" width="10" height="6" rx="2" fillOpacity="0.6" />
          <rect x="306" y="168" width="22" height="6" rx="2" fillOpacity="0.28" />
          <rect x="332" y="168" width="14" height="6" rx="2" fillOpacity="0.52" />
        </g>
      </g>

      {/* Node 03: Family Classifier */}
      <g>
        <rect
          x="444"
          y="92"
          width="160"
          height="92"
          rx="12"
          fill="var(--bg-surface-solid)"
          stroke="var(--text-primary)"
          strokeWidth="1.15"
        />
        <text
          x="460"
          y="112"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          03 / CLASSIFY
        </text>
        <text
          x="460"
          y="136"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Family
        </text>
        <text
          x="460"
          y="153"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Classifier
        </text>
        {/* Tiny taxonomy branch lines */}
        <g stroke="var(--border-strong)" strokeWidth="1">
          <line x1="460" y1="168" x2="496" y2="168" />
          <circle cx="502" cy="168" r="2.2" fill="var(--accent-primary)" stroke="none" />
          <line x1="514" y1="168" x2="546" y2="168" />
          <circle cx="552" cy="168" r="2.2" fill="var(--text-primary)" stroke="none" />
        </g>
      </g>

      {/* Bottom static analysis trace */}
      <g stroke="var(--border-subtle)" strokeWidth="1">
        <line x1="116" y1="184" x2="116" y2="218" strokeDasharray="3 4" />
        <line x1="320" y1="190" x2="320" y2="218" strokeDasharray="3 4" />
        <line x1="524" y1="184" x2="524" y2="218" strokeDasharray="3 4" />
        <line x1="116" y1="218" x2="524" y2="218" />
      </g>
      <circle cx="116" cy="218" r="2.5" fill="var(--border-strong)" />
      <circle cx="320" cy="218" r="3" fill="var(--accent-primary)" />
      <circle cx="524" cy="218" r="2.5" fill="var(--text-primary)" />
      <text
        x="320"
        y="238"
        textAnchor="middle"
        fill="var(--text-muted)"
        fontSize="8.2"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1"
      >
        NON-EXECUTING ARTIFACT INSPECTION → FORENSIC TAXONOMY
      </text>
    </svg>
  );
}

function ScaUebaSvg({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 640 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`grid-${uid}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            stroke="var(--border-subtle)"
            strokeWidth="0.65"
            strokeOpacity="0.65"
          />
        </pattern>
        <marker
          id={`arrow-${uid}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 1 1.5 L 8.5 5 L 1 8.5"
            stroke="var(--text-muted)"
            strokeWidth="1.25"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
        <marker
          id={`arrow-accent-${uid}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 1 1.5 L 8.5 5 L 1 8.5"
            stroke="var(--accent-primary)"
            strokeWidth="1.35"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </marker>
      </defs>

      <rect width="640" height="268" fill={`url(#grid-${uid})`} />

      <line x1="28" y1="36" x2="612" y2="36" stroke="var(--border-subtle)" strokeWidth="1" />
      <text
        x="32"
        y="26"
        fill="var(--text-muted)"
        fontSize="9"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1.4"
      >
        FLOW // DATABASE BEHAVIOURAL MONITORING
      </text>
      <text
        x="608"
        y="26"
        textAnchor="end"
        fill="var(--text-muted)"
        fontSize="9"
        fontFamily="var(--font-mono), monospace"
        letterSpacing="1.2"
      >
        INSIDER THREAT
      </text>

      {/* Connectors */}
      <line
        x1="196"
        y1="126"
        x2="236"
        y2="126"
        stroke="var(--text-muted)"
        strokeWidth="1.35"
        markerEnd={`url(#arrow-${uid})`}
      />
      <line
        x1="402"
        y1="126"
        x2="442"
        y2="126"
        stroke="var(--accent-primary)"
        strokeWidth="1.45"
        markerEnd={`url(#arrow-accent-${uid})`}
      />

      {/* Node 01: DB Activity Stream with subtle cylinder outline */}
      <g>
        <rect
          x="36"
          y="80"
          width="160"
          height="92"
          rx="12"
          fill="var(--bg-surface-solid)"
          stroke="var(--border-strong)"
          strokeWidth="1.15"
        />
        {/* Minimalist DB cylinder icon */}
        <g stroke="var(--text-muted)" strokeWidth="1.05" fill="none">
          <ellipse cx="171" cy="99" rx="11" ry="4" />
          <path d="M 160 99 L 160 113 C 160 115.2 164.9 117 171 117 C 177.1 117 182 115.2 182 113 L 182 99" />
          <path d="M 160 106 C 160 108.2 164.9 110 171 110 C 177.1 110 182 108.2 182 106" />
        </g>
        <text
          x="52"
          y="100"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          01 / STREAM
        </text>
        <text
          x="52"
          y="124"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          DB Activity
        </text>
        <text
          x="52"
          y="141"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Stream
        </text>
        <text
          x="52"
          y="159"
          fill="var(--text-muted)"
          fontSize="8.5"
          fontFamily="var(--font-mono), monospace"
        >
          USER &amp; ENTITY EVENTS
        </text>
      </g>

      {/* Node 02: Behavioural Profiler (Violet Accent Node) */}
      <g>
        <rect
          x="238"
          y="76"
          width="164"
          height="100"
          rx="14"
          fill="var(--bg-surface-solid)"
          stroke="var(--accent-primary)"
          strokeWidth="1.6"
        />
        <circle cx="382" cy="96" r="4" fill="var(--accent-primary)" />
        <circle cx="382" cy="96" r="7.5" stroke="var(--accent-primary)" strokeOpacity="0.3" strokeWidth="1" />
        <text
          x="254"
          y="99"
          fill="var(--accent-text)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          02 / MODEL
        </text>
        <text
          x="254"
          y="124"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Behavioural
        </text>
        <text
          x="254"
          y="142"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Profiler
        </text>
        <text
          x="254"
          y="161"
          fill="var(--text-muted)"
          fontSize="8.5"
          fontFamily="var(--font-mono), monospace"
        >
          BASELINE LEARNING
        </text>
      </g>

      {/* Node 03: Anomaly Signal */}
      <g>
        <rect
          x="444"
          y="80"
          width="160"
          height="92"
          rx="12"
          fill="var(--bg-surface-solid)"
          stroke="var(--text-primary)"
          strokeWidth="1.15"
        />
        <text
          x="460"
          y="100"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          03 / SIGNAL
        </text>
        <text
          x="460"
          y="124"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Anomaly
        </text>
        <text
          x="460"
          y="141"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="var(--font-sans), sans-serif"
        >
          Signal
        </text>
        <text
          x="460"
          y="159"
          fill="var(--text-muted)"
          fontSize="8.5"
          fontFamily="var(--font-mono), monospace"
        >
          TRIAGE &amp; REVIEW
        </text>
      </g>

      {/* Baseline wave curve band underneath showing normal baseline vs deviation spike */}
      <g>
        <line
          x1="36"
          y1="216"
          x2="604"
          y2="216"
          stroke="var(--border-subtle)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <path
          d="M 36 222 C 74 222, 92 208, 126 216 C 160 224, 184 210, 224 216 C 264 222, 288 211, 326 216 C 364 221, 396 206, 434 216 C 454 221, 466 221, 476 212 L 492 184 L 508 216 C 530 218, 560 214, 604 216"
          stroke="var(--text-secondary)"
          strokeWidth="1.25"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 476 212 L 492 184 L 508 216"
          stroke="var(--accent-primary)"
          strokeWidth="1.65"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="492" cy="184" r="3.5" fill="var(--accent-primary)" />
        <circle cx="492" cy="184" r="7" stroke="var(--accent-primary)" strokeOpacity="0.3" strokeWidth="1" />
        <text
          x="36"
          y="241"
          fill="var(--text-muted)"
          fontSize="8.2"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="0.9"
        >
          EXPECTED ACCESS BASELINE
        </text>
        <text
          x="604"
          y="241"
          textAnchor="end"
          fill="var(--accent-text)"
          fontSize="8.2"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="0.9"
        >
          DEVIATION EVENT
        </text>
      </g>
    </svg>
  );
}

function LlmSocSvg({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 640 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="var(--border-subtle)" strokeWidth="0.65" strokeOpacity="0.65" />
        </pattern>
      </defs>
      <rect width="640" height="268" fill={`url(#grid-${uid})`} />
      <line x1="28" y1="36" x2="612" y2="36" stroke="var(--border-subtle)" strokeWidth="1" />
      <text x="28" y="25" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.4">
        SOC // L1 TRIAGE SUPPORT
      </text>
      <text x="612" y="25" textAnchor="end" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
        PROTOTYPE
      </text>

      {/* Connector arrows */}
      <line x1="196" y1="138" x2="232" y2="138" stroke="var(--text-muted)" strokeWidth="1.2" />
      <polygon points="232,138 225,134 225,142" fill="var(--text-muted)" />
      <line x1="408" y1="138" x2="444" y2="138" stroke="var(--accent-primary)" strokeWidth="1.2" />
      <polygon points="444,138 437,134 437,142" fill="var(--accent-primary)" />

      {/* Stage 1: SIEM Alerts & Logs */}
      <rect x="28" y="84" width="168" height="108" rx="14" fill="var(--bg-surface-solid)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="46" y="109" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        01 / INGEST
      </text>
      <text x="46" y="131" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        SIEM Alerts
      </text>
      <text x="46" y="149" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        &amp; Raw Logs
      </text>
      <rect x="46" y="164" width="126" height="4" rx="2" fill="var(--border-subtle)" />
      <rect x="46" y="173" width="92" height="4" rx="2" fill="var(--border-subtle)" />

      {/* Stage 2: LLM Triage & Context */}
      <rect x="234" y="76" width="172" height="124" rx="14" fill="var(--bg-surface-solid)" stroke="var(--accent-primary)" strokeWidth="1.4" />
      <circle cx="384" cy="100" r="4" fill="var(--accent-primary)" />
      <circle cx="384" cy="100" r="8" stroke="var(--accent-primary)" strokeOpacity="0.32" strokeWidth="1" />
      <text x="252" y="104" fill="var(--accent-text)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        02 / ANALYZE
      </text>
      <text x="252" y="128" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        LLM Triage
      </text>
      <text x="252" y="146" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        &amp; Context
      </text>
      <rect x="252" y="164" width="132" height="14" rx="7" fill="var(--accent-soft)" />
      <rect x="252" y="164" width="84" height="14" rx="7" fill="var(--accent-primary)" fillOpacity="0.4" />

      {/* Stage 3: L1 Response Support */}
      <rect x="444" y="84" width="168" height="108" rx="14" fill="var(--bg-surface-solid)" stroke="var(--text-primary)" strokeWidth="1" />
      <text x="462" y="109" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        03 / ASSIST
      </text>
      <text x="462" y="131" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        L1 Response
      </text>
      <text x="462" y="149" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Summary
      </text>
      <line x1="462" y1="168" x2="554" y2="168" stroke="var(--border-subtle)" strokeWidth="1.5" />
      <circle cx="574" cy="168" r="3.5" fill="var(--accent-primary)" />

      {/* Footer line */}
      <text x="320" y="238" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
        ALERT SUMMARIZATION · THREAT INTEL CONTEXT · HUMAN-IN-THE-LOOP
      </text>
    </svg>
  );
}

function MasterVaptSvg({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 640 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="var(--border-subtle)" strokeWidth="0.65" strokeOpacity="0.65" />
        </pattern>
      </defs>
      <rect width="640" height="268" fill={`url(#grid-${uid})`} />
      <line x1="28" y1="36" x2="612" y2="36" stroke="var(--border-subtle)" strokeWidth="1" />
      <text x="28" y="25" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.4">
        VAPT // ASSESSMENT WORKFLOW
      </text>
      <text x="612" y="25" textAnchor="end" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
        UTILITY
      </text>

      <line x1="196" y1="138" x2="232" y2="138" stroke="var(--text-muted)" strokeWidth="1.2" />
      <polygon points="232,138 225,134 225,142" fill="var(--text-muted)" />
      <line x1="408" y1="138" x2="444" y2="138" stroke="var(--accent-primary)" strokeWidth="1.2" />
      <polygon points="444,138 437,134 437,142" fill="var(--accent-primary)" />

      {/* Stage 1: Recon & Enumeration */}
      <rect x="28" y="84" width="168" height="108" rx="14" fill="var(--bg-surface-solid)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="46" y="109" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        01 / DISCOVER
      </text>
      <text x="46" y="131" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Recon &amp;
      </text>
      <text x="46" y="149" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Enumeration
      </text>
      <g stroke="var(--accent-primary)" strokeWidth="1" strokeOpacity="0.6">
        <circle cx="58" cy="172" r="5" />
        <circle cx="80" cy="172" r="5" />
        <circle cx="102" cy="172" r="5" />
      </g>

      {/* Stage 2: Vulnerability Identification */}
      <rect x="234" y="76" width="172" height="124" rx="14" fill="var(--bg-surface-solid)" stroke="var(--accent-primary)" strokeWidth="1.4" />
      <text x="252" y="104" fill="var(--accent-text)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        02 / ASSESS
      </text>
      <text x="252" y="128" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Vulnerability
      </text>
      <text x="252" y="146" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Identification
      </text>
      <path d="M254 166h40M302 166h28M338 166h44" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.65" />
      <path d="M254 178h60M322 178h40" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinecap="round" />

      {/* Stage 3: Risk & Reporting */}
      <rect x="444" y="84" width="168" height="108" rx="14" fill="var(--bg-surface-solid)" stroke="var(--text-primary)" strokeWidth="1" />
      <text x="462" y="109" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        03 / REPORT
      </text>
      <text x="462" y="131" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Risk &amp;
      </text>
      <text x="462" y="149" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Documentation
      </text>
      <circle cx="468" cy="172" r="3" fill="var(--badge-success-text)" />
      <line x1="478" y1="172" x2="572" y2="172" stroke="var(--border-subtle)" strokeWidth="1.5" />

      <text x="320" y="238" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
        WEB &amp; NETWORK SECURITY · FINDINGS ORGANIZATION · RISK CLASSIFICATION
      </text>
    </svg>
  );
}

function NeuroSymbolicSvg({ uid }: { uid: string }) {
  return (
    <svg
      viewBox="0 0 640 268"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`grid-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="var(--border-subtle)" strokeWidth="0.65" strokeOpacity="0.65" />
        </pattern>
      </defs>
      <rect width="640" height="268" fill={`url(#grid-${uid})`} />
      <line x1="28" y1="36" x2="612" y2="36" stroke="var(--border-subtle)" strokeWidth="1" />
      <text x="28" y="25" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.4">
        FORENSICS // KNOWLEDGE GRAPH
      </text>
      <text x="612" y="25" textAnchor="end" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
        ONGOING RESEARCH
      </text>

      <line x1="196" y1="138" x2="232" y2="138" stroke="var(--text-muted)" strokeWidth="1.2" />
      <polygon points="232,138 225,134 225,142" fill="var(--text-muted)" />
      <line x1="408" y1="138" x2="444" y2="138" stroke="var(--accent-primary)" strokeWidth="1.2" />
      <polygon points="444,138 437,134 437,142" fill="var(--accent-primary)" />

      {/* Stage 1: Evidence */}
      <rect x="28" y="84" width="168" height="108" rx="14" fill="var(--bg-surface-solid)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="46" y="109" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        01 / ARTIFACTS
      </text>
      <text x="46" y="131" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Forensic
      </text>
      <text x="46" y="149" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Evidence
      </text>
      <rect x="46" y="164" width="24" height="12" rx="3" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="0.9" />
      <rect x="76" y="164" width="24" height="12" rx="3" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="0.9" />
      <rect x="106" y="164" width="24" height="12" rx="3" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="0.9" />

      {/* Stage 2: Cognitive Cyber Graph */}
      <rect x="234" y="70" width="172" height="136" rx="14" fill="var(--bg-surface-solid)" stroke="var(--accent-primary)" strokeWidth="1.4" />
      <text x="252" y="96" fill="var(--accent-text)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        02 / REASON
      </text>
      <text x="252" y="117" fill="var(--text-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Cognitive Graph
      </text>
      {/* Mini knowledge graph nodes */}
      <g stroke="var(--accent-primary)" strokeWidth="1" strokeOpacity="0.55">
        <line x1="274" y1="156" x2="320" y2="140" />
        <line x1="320" y1="140" x2="366" y2="156" />
        <line x1="274" y1="156" x2="320" y2="180" />
        <line x1="366" y1="156" x2="320" y2="180" />
        <line x1="320" y1="140" x2="320" y2="180" strokeDasharray="2 3" />
      </g>
      <circle cx="274" cy="156" r="5" fill="var(--text-primary)" />
      <circle cx="320" cy="140" r="6" fill="var(--accent-primary)" />
      <circle cx="366" cy="156" r="5" fill="var(--text-primary)" />
      <circle cx="320" cy="180" r="5" fill="var(--accent-soft)" stroke="var(--accent-primary)" strokeWidth="1.3" />

      {/* Stage 3: Explainable Reconstruction */}
      <rect x="444" y="84" width="168" height="108" rx="14" fill="var(--bg-surface-solid)" stroke="var(--text-primary)" strokeWidth="1" />
      <text x="462" y="109" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-mono), monospace" letterSpacing="1">
        03 / EXPLAIN
      </text>
      <text x="462" y="131" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Attack Path
      </text>
      <text x="462" y="149" fill="var(--text-primary)" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans), sans-serif">
        Reasoning
      </text>
      <circle cx="468" cy="172" r="3" fill="var(--accent-primary)" />
      <line x1="478" y1="172" x2="572" y2="172" stroke="var(--border-subtle)" strokeWidth="1.5" strokeDasharray="3 3" />

      <text x="320" y="238" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
        ENTITY-RELATIONSHIP MODELING · NEURO-SYMBOLIC INFERENCE · INTERPRETABILITY
      </text>
    </svg>
  );
}

export function ProjectSchematic({
  projectId,
  title,
  compact = false,
}: ProjectSchematicProps) {
  const meta = PROJECT_META[projectId];
  const uid = `${projectId}-${compact ? "card" : "detail"}`;

  return (
    <figure className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/80">
      <div
        role="img"
        aria-label={`Technical Architecture Schematic for ${title}. ${meta.summary}`}
        className={`flex flex-1 items-center justify-center ${
          compact ? "p-2.5 sm:p-3.5" : "p-4 md:p-6"
        }`}
      >
        {projectId === "aegisx" && <AegisXSvg uid={uid} />}
        {projectId === "android-malware-classification" && (
          <AndroidMalwareSvg uid={uid} />
        )}
        {projectId === "sca-ueba" && <ScaUebaSvg uid={uid} />}
        {projectId === "llm-soc-analyst" && <LlmSocSvg uid={uid} />}
        {projectId === "master-vapt-tool" && <MasterVaptSvg uid={uid} />}
        {projectId === "neuro-symbolic-forensics" && (
          <NeuroSymbolicSvg uid={uid} />
        )}
      </div>

      <figcaption className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-4 py-2.5 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
        <span className="truncate">Technical Architecture Schematic</span>
        <span className="shrink-0 font-medium text-[var(--accent-text)]">
          {meta.code}
        </span>
      </figcaption>
    </figure>
  );
}
