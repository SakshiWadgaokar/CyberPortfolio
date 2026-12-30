"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { portfolioData } from "@/data/portfolio";

const LOADER_STORAGE_KEY = "sw_loader_seen";
const HARD_FAILSAFE_MS = 860;
const PARTICLE_COUNT = 26;
const CONNECT_DISTANCE = 148;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
  alpha: number;
}

function createParticles(width: number, height: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const isAccent = i % 7 === 0 && i < 22;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: isAccent ? 2.4 : 1.35 + (i % 2) * 0.35,
      accent: isAccent,
      alpha: isAccent ? 0.72 : 0.24 + (i % 3) * 0.06,
    });
  }
  return particles;
}

function markLoaderSeen(): void {
  try {
    window.sessionStorage.setItem(LOADER_STORAGE_KEY, "1");
  } catch {
    // Ignore restricted storage environments.
  }
}

function hasSeenLoader(): boolean {
  try {
    return window.sessionStorage.getItem(LOADER_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function Loader() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const statusTextRef = useRef<HTMLSpanElement | null>(null);

  const hasExitedRef = useRef(false);
  const progressRef = useRef(0);
  const readyRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const particleRafRef = useRef<number | null>(null);
  const failsafeRef = useRef<number | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const [unmounted, setUnmounted] = useState(false);

  const updateReadout = useCallback((value: number) => {
    const clamped = Math.min(100, Math.max(0, Math.round(value)));
    if (progressTextRef.current) {
      progressTextRef.current.textContent = `${String(clamped).padStart(3, "0")}%`;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${clamped / 100})`;
    }
    if (statusTextRef.current) {
      statusTextRef.current.textContent = clamped >= 100 ? "READY" : "INITIALIZING";
    }
  }, []);

  const triggerExit = useCallback(
    (instant = false) => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (failsafeRef.current !== null) {
        window.clearTimeout(failsafeRef.current);
        failsafeRef.current = null;
      }

      markLoaderSeen();
      progressRef.current = 100;
      updateReadout(100);

      const overlay = overlayRef.current;
      if (instant || !overlay) {
        setUnmounted(true);
        return;
      }

      overlay.style.pointerEvents = "none";
      tweenRef.current = gsap.to(overlay, {
        yPercent: -100,
        duration: 0.7,
        ease: "power4.inOut",
        onComplete: () => {
          setUnmounted(true);
        },
      });
    },
    [updateReadout],
  );

  // Lifecycle: skip on reduced motion or repeat session visit; track real fonts readiness + failsafe.
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || hasSeenLoader()) {
      markLoaderSeen();
      hasExitedRef.current = true;
      setUnmounted(true);
      return;
    }

    let cancelled = false;
    let tickCount = 0;

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready
        .then(() => {
          if (!cancelled) {
            readyRef.current = true;
          }
        })
        .catch(() => {
          if (!cancelled) {
            readyRef.current = true;
          }
        });
    } else {
      readyRef.current = true;
    }

    failsafeRef.current = window.setTimeout(() => {
      if (!cancelled) {
        readyRef.current = true;
        triggerExit(false);
      }
    }, HARD_FAILSAFE_MS);

    const startTime = performance.now();

    const step = (now: number) => {
      if (cancelled || hasExitedRef.current) return;

      tickCount += 1;
      const elapsed = now - startTime;

      if (readyRef.current && tickCount >= 2) {
        const next = progressRef.current + Math.max(14, (100 - progressRef.current) * 0.42);
        progressRef.current = Math.min(100, next);
      } else {
        const target = Math.min(84, 18 + elapsed * 0.11);
        progressRef.current = Math.max(progressRef.current, target);
      }

      updateReadout(progressRef.current);

      if (progressRef.current >= 99.5 && readyRef.current) {
        triggerExit(false);
        return;
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    progressRef.current = 12;
    updateReadout(12);
    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (failsafeRef.current !== null) {
        window.clearTimeout(failsafeRef.current);
      }
      if (tweenRef.current) {
        tweenRef.current.kill();
      }
    };
  }, [triggerExit, updateReadout]);

  // Subtle Canvas2D sparse encrypted network particle field.
  useEffect(() => {
    if (unmounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = createParticles(width, height);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const p of particles) {
        if (p.x > width) p.x = Math.random() * width;
        if (p.y > height) p.y = Math.random() * height;
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;
      }

      const isDark = document.documentElement.dataset.theme === "dark";
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CONNECT_DISTANCE) {
            const factor = 1 - dist / CONNECT_DISTANCE;
            if (a.accent || b.accent) {
              ctx.strokeStyle = isDark
                ? `rgba(154, 128, 255, ${(factor * 0.34).toFixed(3)})`
                : `rgba(119, 87, 232, ${(factor * 0.22).toFixed(3)})`;
            } else {
              ctx.strokeStyle = isDark
                ? `rgba(220, 216, 255, ${(factor * 0.16).toFixed(3)})`
                : `rgba(23, 23, 33, ${(factor * 0.11).toFixed(3)})`;
            }
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.accent) {
          ctx.fillStyle = isDark
            ? `rgba(167, 139, 250, ${p.alpha})`
            : `rgba(119, 87, 232, ${p.alpha})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(226, 223, 255, ${p.alpha})`
            : `rgba(23, 23, 33, ${p.alpha})`;
        }
        ctx.fill();
      }

      particleRafRef.current = window.requestAnimationFrame(draw);
    };

    particleRafRef.current = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      if (particleRafRef.current !== null) {
        window.cancelAnimationFrame(particleRafRef.current);
      }
      particles = [];
    };
  }, [unmounted]);

  if (unmounted) return null;

  const fullNameUpper = portfolioData.profile.fullName.toUpperCase();
  const monogram = portfolioData.profile.monogram;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[var(--bg-base)] px-6 py-6 text-[var(--text-primary)] sm:px-10 sm:py-8"
    >
      {/* Sparse Canvas2D encrypted network background */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Top editorial bar */}
      <div className="relative z-10 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          {fullNameUpper} // PORTFOLIO
        </span>

        <button
          type="button"
          onClick={() => triggerExit(false)}
          className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)]"
        >
          Skip
        </button>
      </div>

      {/* Centered subtle monogram ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 flex flex-1 items-center justify-center"
      >
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="var(--text-primary)"
              strokeOpacity="0.14"
              strokeWidth="0.9"
            />
            <circle
              cx="60"
              cy="60"
              r="45"
              stroke="var(--accent-primary)"
              strokeOpacity="0.45"
              strokeWidth="0.9"
              strokeDasharray="2 5"
            />
            <circle cx="60" cy="6" r="2.6" fill="var(--accent-primary)" />
          </svg>
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[var(--text-primary)]">
            {monogram}
          </span>
        </div>
      </div>

      {/* Bottom status & hairline progress bar */}
      <div aria-hidden="true" className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span ref={statusTextRef} className="text-[var(--text-secondary)]">
            INITIALIZING
          </span>
          <span
            ref={progressTextRef}
            className="tabular-nums tracking-[0.08em] text-[var(--text-primary)]"
          >
            000%
          </span>
        </div>
        <div className="h-[1px] w-full overflow-hidden bg-[var(--border-subtle)]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[var(--accent-primary)]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Loader;
