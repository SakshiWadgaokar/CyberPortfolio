"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
  depth: number;
}

interface SignalPulse {
  from: number;
  to: number;
  t: number;
  speed: number;
}

const GRAIN_SVG_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E\")";

export function AmbientBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<"light" | "dark">(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let resizeTimerId: ReturnType<typeof setTimeout> | null = null;
    let width = 0;
    let height = 0;
    let prevWidth = 0;
    let prevHeight = 0;
    let dpr = 1;
    let isVisible = !document.hidden;
    let isDesktop = desktopQuery.matches;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const nodes: ConstellationNode[] = [];
    const pulses: SignalPulse[] = [];

    const getConfig = () => ({
      nodeCount: isDesktop ? 46 : 18,
      maxEdgeDist: isDesktop ? 185 : 125,
      pointerDist: 215,
      pulseCount: isDesktop ? 8 : 3,
    });

    const seedNodes = () => {
      const { nodeCount } = getConfig();
      nodes.length = 0;
      for (let i = 0; i < nodeCount; i++) {
        const angle = (i / nodeCount) * Math.PI * 2;
        const ringFactor = 0.22 + ((i * 37) % 100) / 130;
        const x =
          (((Math.cos(angle) * ringFactor + 1) * 0.5) * 0.94 + 0.03) * width;
        const y =
          (((Math.sin(angle * 1.41) * ringFactor + 1) * 0.5) * 0.94 + 0.03) *
          height;
        const speedScale = isDesktop
          ? 0.16 + (i % 5) * 0.04
          : 0.1 + (i % 4) * 0.03;
        const driftAngle = ((i * 73) % 360) * (Math.PI / 180);

        nodes.push({
          x,
          y,
          vx: Math.cos(driftAngle) * speedScale,
          vy: Math.sin(driftAngle) * speedScale,
          radius: i % 3 === 0 ? 2.8 : 1.9,
          accent: i % 3 === 0,
          depth: 0.45 + (i % 3) * 0.25,
        });
      }
    };

    const pickPulsePair = (): { from: number; to: number } | null => {
      const { maxEdgeDist } = getConfig();
      if (nodes.length < 2) return null;
      const startIdx = Math.floor(Math.random() * nodes.length);
      const origin = nodes[startIdx];
      let bestIdx = -1;
      let bestDist = maxEdgeDist;

      for (let j = 0; j < nodes.length; j++) {
        if (j === startIdx) continue;
        const dx = origin.x - nodes[j].x;
        const dy = origin.y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist > 40 && dist < bestDist) {
          bestDist = dist;
          bestIdx = j;
        }
      }

      if (bestIdx === -1) return null;
      return { from: startIdx, to: bestIdx };
    };

    const seedPulses = () => {
      const { pulseCount } = getConfig();
      pulses.length = 0;
      for (let i = 0; i < pulseCount; i++) {
        const pair = pickPulsePair();
        if (pair) {
          pulses.push({
            from: pair.from,
            to: pair.to,
            t: Math.random(),
            speed: 0.0052 + Math.random() * 0.0036,
          });
        }
      }
    };

    const getPalette = () => {
      if (themeRef.current === "dark") {
        return {
          baseNode: "rgba(220, 216, 255, 0.56)",
          accentNode: "rgba(154, 128, 255, 0.85)",
          edgeBase: (a: number) => `rgba(220, 216, 255, ${a.toFixed(3)})`,
          edgeAccent: (a: number) => `rgba(154, 128, 255, ${a.toFixed(3)})`,
          pulseCore: (a: number) => `rgba(187, 167, 255, ${a.toFixed(3)})`,
          pulseHalo: (a: number) => `rgba(140, 111, 247, ${a.toFixed(3)})`,
          auraInner: "rgba(140, 111, 247, 0.16)",
          auraOuter: "rgba(140, 111, 247, 0)",
        };
      }
      return {
        baseNode: "rgba(23, 23, 33, 0.34)",
        accentNode: "rgba(119, 87, 232, 0.72)",
        edgeBase: (a: number) => `rgba(23, 23, 33, ${a.toFixed(3)})`,
        edgeAccent: (a: number) => `rgba(119, 87, 232, ${a.toFixed(3)})`,
        pulseCore: (a: number) => `rgba(119, 87, 232, ${a.toFixed(3)})`,
        pulseHalo: (a: number) => `rgba(119, 87, 232, ${a.toFixed(3)})`,
        auraInner: "rgba(119, 87, 232, 0.13)",
        auraOuter: "rgba(119, 87, 232, 0)",
      };
    };

    const getParallaxY = (node: ConstellationNode, scrollY: number) => {
      const offset = (scrollY * 0.08 * node.depth) % (height + 80);
      let py = node.y - offset;
      while (py < -40) py += height + 80;
      while (py > height + 40) py -= height + 80;
      return py;
    };

    const drawFrame = (advance: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const { maxEdgeDist, pointerDist } = getConfig();
      const palette = getPalette();
      const scrollY = window.scrollY;
      const isDark = themeRef.current === "dark";

      const screenPos: { x: number; y: number }[] = new Array(nodes.length);
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (advance) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 10 || node.x > width - 10) node.vx *= -1;
          if (node.y < 10 || node.y > height - 10) node.vy *= -1;
        }
        screenPos[i] = {
          x: node.x,
          y: getParallaxY(node, scrollY),
        };
      }

      // Soft cursor aura
      if (pointer.active && isDesktop) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          pointerDist
        );
        grad.addColorStop(0, palette.auraInner);
        grad.addColorStop(1, palette.auraOuter);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, pointerDist, 0, Math.PI * 2);
        ctx.fill();
      }

      // Proximity-faded constellation edges (clearly visible)
      const maxEdgeDistSq = maxEdgeDist * maxEdgeDist;
      ctx.lineWidth = isDark ? 1.0 : 0.95;
      for (let i = 0; i < nodes.length; i++) {
        const a = screenPos[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = screenPos[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > maxEdgeDistSq) continue;

          const dist = Math.sqrt(distSq);
          const strength = 1 - dist / maxEdgeDist;
          const isAccentEdge = nodes[i].accent || nodes[j].accent;
          const alpha = isAccentEdge
            ? 0.14 + strength * (isDark ? 0.24 : 0.2)
            : 0.09 + strength * (isDark ? 0.16 : 0.13);

          ctx.strokeStyle = isAccentEdge
            ? palette.edgeAccent(alpha)
            : palette.edgeBase(alpha);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Glowing encrypted signal pulses gliding along edges
      if (advance) {
        for (let i = 0; i < pulses.length; i++) {
          const pulse = pulses[i];
          const a = screenPos[pulse.from];
          const b = screenPos[pulse.to];
          if (!a || !b) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);

          pulse.t += pulse.speed;
          if (pulse.t >= 1 || dist > maxEdgeDist * 1.45) {
            const next = pickPulsePair();
            if (next) {
              pulse.from = next.from;
              pulse.to = next.to;
              pulse.t = 0;
              pulse.speed = 0.0048 + Math.random() * 0.0036;
            }
            continue;
          }

          const px = a.x + (b.x - a.x) * pulse.t;
          const py = a.y + (b.y - a.y) * pulse.t;
          const envelope = Math.sin(pulse.t * Math.PI);

          ctx.fillStyle = palette.pulseHalo((isDark ? 0.32 : 0.24) * envelope);
          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = palette.pulseCore((isDark ? 0.92 : 0.8) * envelope);
          ctx.beginPath();
          ctx.arc(px, py, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Nodes & luminous pointer threads
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const pos = screenPos[i];
        let nearPointer = 0;

        if (pointer.active && isDesktop) {
          const pd = Math.hypot(pos.x - pointer.x, pos.y - pointer.y);
          if (pd < pointerDist) {
            nearPointer = 1 - pd / pointerDist;
            ctx.strokeStyle = palette.edgeAccent(
              nearPointer * (isDark ? 0.45 : 0.36)
            );
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        if (nearPointer > 0.05) {
          ctx.fillStyle = palette.pulseCore(0.55 + nearPointer * 0.4);
        } else {
          ctx.fillStyle = node.accent ? palette.accentNode : palette.baseNode;
        }

        ctx.beginPath();
        ctx.arc(
          pos.x,
          pos.y,
          node.radius + nearPointer * 1.4,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
    };

    const resize = (force = false) => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const nextDesktop = desktopQuery.matches;
      const densityChanged = nextDesktop !== isDesktop;

      // Ignore minor mobile height-only resizes (e.g. URL bar collapse on scroll)
      if (
        !force &&
        !densityChanged &&
        prevWidth > 0 &&
        nextWidth === prevWidth &&
        Math.abs(nextHeight - prevHeight) < 120
      ) {
        return;
      }

      isDesktop = nextDesktop;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = nextWidth;
      height = nextHeight;
      prevWidth = nextWidth;
      prevHeight = nextHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0 || densityChanged) {
        seedNodes();
        seedPulses();
      } else {
        for (const node of nodes) {
          node.x = Math.min(Math.max(node.x, 12), width - 12);
          node.y = Math.min(Math.max(node.y, 12), height - 12);
        }
      }

      if (motionQuery.matches) {
        drawFrame(false);
      }
    };

    const onResize = () => {
      if (resizeTimerId !== null) {
        clearTimeout(resizeTimerId);
      }
      resizeTimerId = setTimeout(() => {
        resizeTimerId = null;
        resize();
      }, 120);
    };

    const onDesktopChange = () => resize(true);

    const renderLoop = () => {
      rafId = 0;
      if (!isVisible || motionQuery.matches) return;
      drawFrame(true);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !motionQuery.matches && rafId === 0) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        drawFrame(false);
      } else if (isVisible && rafId === 0) {
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    resize(true);
    if (motionQuery.matches) {
      drawFrame(false);
    } else {
      rafId = window.requestAnimationFrame(renderLoop);
    }

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);
    desktopQuery.addEventListener("change", onDesktopChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeTimerId !== null) clearTimeout(resizeTimerId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
      desktopQuery.removeEventListener("change", onDesktopChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Layer 1: Rich Atmospheric Aura Washes (mode-aware via CSS vars) */}
      <div
        className="ambient-drift-a absolute -top-[16%] -right-[8%] h-[680px] w-[680px] rounded-full blur-3xl md:h-[900px] md:w-[900px]"
        style={{ background: "var(--aura-1)" }}
      />
      <div
        className="ambient-drift-b absolute top-[24%] -left-[12%] h-[640px] w-[640px] rounded-full blur-3xl md:h-[840px] md:w-[840px]"
        style={{ background: "var(--aura-2)" }}
      />
      <div
        className="ambient-drift-a absolute -bottom-[20%] left-[20%] h-[600px] w-[920px] rounded-full blur-3xl"
        style={{ background: "var(--aura-3)" }}
      />

      {/* Layer 2: Blueprint Coordinate Grid & Crosshairs */}
      <div className="bg-blueprint-grid absolute inset-0" />

      {/* Layer 3: Asymmetric Concentric Orbital Shield Rings (slow counter-rotation) */}
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="orbit-cw absolute -top-[180px] -right-[180px] h-[540px] w-[540px] md:-top-[220px] md:-right-[180px] md:h-[740px] md:w-[740px]"
      >
        <circle
          cx="300"
          cy="300"
          r="270"
          stroke="var(--orbit-stroke)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="300"
          cy="300"
          r="215"
          stroke="var(--orbit-stroke-muted)"
          strokeWidth="1"
        />
        <circle
          cx="300"
          cy="300"
          r="158"
          stroke="var(--orbit-stroke)"
          strokeWidth="1"
          strokeDasharray="2 8"
        />
        <circle cx="300" cy="30" r="3.5" fill="var(--accent-primary)" fillOpacity="0.65" />
        <circle cx="515" cy="300" r="2.8" fill="var(--accent-primary)" fillOpacity="0.45" />
        <path
          d="M300 18v18M300 564v18M18 300h18M564 300h18"
          stroke="var(--orbit-stroke)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      <svg
        viewBox="0 0 500 500"
        fill="none"
        className="orbit-ccw absolute -bottom-[190px] -left-[190px] h-[460px] w-[460px] md:-bottom-[230px] md:-left-[200px] md:h-[640px] md:w-[640px]"
      >
        <circle
          cx="250"
          cy="250"
          r="222"
          stroke="var(--orbit-stroke-muted)"
          strokeWidth="1"
          strokeDasharray="4 12"
        />
        <circle
          cx="250"
          cy="250"
          r="164"
          stroke="var(--orbit-stroke)"
          strokeWidth="1"
        />
        <circle
          cx="250"
          cy="28"
          r="3"
          fill="var(--accent-primary)"
          fillOpacity="0.5"
        />
        <circle
          cx="250"
          cy="414"
          r="2.5"
          fill="var(--accent-primary)"
          fillOpacity="0.6"
        />
      </svg>

      {/* Layer 4: Vibrant Interactive Encrypted Network Constellation (Desktop & Mobile) */}
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Layer 5: Subtle tactile studio grain */}
      <div
        className={`absolute inset-0 ${
          theme === "dark"
            ? "opacity-[0.04] mix-blend-screen"
            : "opacity-[0.032] mix-blend-multiply"
        }`}
        style={{
          backgroundImage: GRAIN_SVG_URI,
          backgroundRepeat: "repeat",
        }}
      />
    </div>
  );
}
