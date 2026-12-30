"use client";

import { useState, type ComponentType } from "react";
import {
  Building2,
  Code2,
  Cpu,
  GraduationCap,
  Network,
  Pause,
  Play,
  Search,
  Shield,
  Terminal,
  type LucideProps,
} from "lucide-react";
import { portfolioData, type HighlightItem } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const ICON_MAP: Record<HighlightItem["iconKey"], ComponentType<LucideProps>> = {
  shield: Shield,
  terminal: Terminal,
  building: Building2,
  "graduation-cap": GraduationCap,
  cpu: Cpu,
  search: Search,
  code: Code2,
  network: Network,
};

function HighlightChip({ item }: { item: HighlightItem }) {
  const Icon = ICON_MAP[item.iconKey];

  return (
    <div className="inline-flex shrink-0 items-center gap-3 text-[var(--text-primary)]">
      <Icon
        size={16}
        strokeWidth={1.5}
        className="shrink-0 text-[var(--text-secondary)]"
        aria-hidden="true"
      />
      <span className="whitespace-nowrap text-sm font-medium tracking-[-0.01em] sm:text-[0.95rem]">
        {item.label}
      </span>
    </div>
  );
}

export function HighlightsMarquee() {
  const { reducedMotion } = useSmoothScroll();
  const [isPaused, setIsPaused] = useState(false);
  const highlights = portfolioData.highlights;

  return (
    <section
      id="highlights"
      aria-label="Professional highlights"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-10 md:py-12 overflow-x-clip"
    >
      <h2 className="sr-only">Professional Highlights</h2>
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 xl:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="eyebrow-pill">
            <span className="eyebrow-pill-tag">05</span>
            <span>Professional Highlights</span>
          </div>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={
                isPaused
                  ? "Resume scrolling highlights marquee"
                  : "Pause scrolling highlights marquee"
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-base)]/70 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/50 hover:text-[var(--text-primary)]"
            >
              {isPaused ? (
                <>
                  <Play size={11} strokeWidth={1.75} aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause size={11} strokeWidth={1.75} aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {reducedMotion ? (
        <div className="mx-auto mt-6 max-w-[1360px] px-5 md:px-8 xl:px-12">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = ICON_MAP[item.iconKey];
              return (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 px-4 py-3.5"
                >
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-[var(--text-secondary)]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div
          className="marquee-group mt-6 overflow-hidden py-2"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          }}
        >
          <div
            className="marquee-track items-center"
            style={isPaused ? { animationPlayState: "paused" } : undefined}
          >
            {/* Primary accessible list */}
            <ul className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12">
              {highlights.map((item) => (
                <li
                  key={`primary-${item.id}`}
                  className="flex shrink-0 items-center gap-8 md:gap-12"
                >
                  <HighlightChip item={item} />
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--border-strong)]"
                  />
                </li>
              ))}
            </ul>

            {/* Seamless visual clone */}
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
            >
              {highlights.map((item) => (
                <div
                  key={`clone-${item.id}`}
                  className="flex shrink-0 items-center gap-8 md:gap-12"
                >
                  <HighlightChip item={item} />
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--border-strong)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
