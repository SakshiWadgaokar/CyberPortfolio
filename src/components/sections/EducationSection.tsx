"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData, type EducationEntry } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const LEVEL_LABELS: Record<EducationEntry["level"], string> = {
  postgraduate: "Postgraduate",
  undergraduate: "Undergraduate",
  "higher-secondary": "Higher Secondary",
  secondary: "Secondary",
};

export function EducationSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const education = portfolioData.education;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-edu-row]");
      if (rows.length === 0) return;

      gsap.fromTo(
        rows,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="education"
      ref={sectionRef}
      aria-labelledby="education-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 py-20 md:px-8 md:py-28 xl:px-12">
        {/* Header */}
        <div className="space-y-5">
          <p className="eyebrow-pill">
            <span className="eyebrow-pill-tag">08</span>
            <span>Education</span>
          </p>

          <h2
            id="education-heading"
            className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
          >
            Academic{" "}
            <em className="font-serif-italic font-normal text-[var(--accent-primary)]">
              Foundation
            </em>
            .
          </h2>
        </div>

        {/* Compact Hairline-Separated Vertical Timeline */}
        <div className="relative mt-12 md:mt-14">
          {/* Subtle Desktop Node Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-2.5 hidden w-px -translate-x-1/2 bg-[var(--border-subtle)] lg:block"
          />

          <ol className="border-b border-[var(--border-subtle)]">
            {education.map((entry) => {
              const isUniversity =
                entry.level === "postgraduate" ||
                entry.level === "undergraduate";
              const levelLabel = LEVEL_LABELS[entry.level];
              const scoreText =
                entry.scoreLabel === "CGPA"
                  ? `CGPA: ${entry.scoreValue}`
                  : entry.scoreValue;

              return (
                <li
                  key={entry.id}
                  data-edu-row
                  className="relative border-t border-[var(--border-subtle)] py-6 md:py-7 lg:pl-10"
                >
                  {/* Desktop Rail Node */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 left-2.5 hidden -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-[var(--bg-base)] lg:block ${
                      entry.level === "postgraduate"
                        ? "h-2.5 w-2.5 bg-[var(--accent-primary)]"
                        : entry.level === "undergraduate"
                          ? "h-2.5 w-2.5 border-2 border-[var(--accent-primary)] bg-[var(--bg-base)]"
                          : "h-2 w-2 bg-[var(--border-strong)]"
                    }`}
                  />

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center lg:gap-8">
                    {/* Left Column: Confirmed Period or Academic Level */}
                    <div className="min-w-0 lg:col-span-3">
                      {entry.period ? (
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 lg:flex-col lg:gap-y-1">
                          <span className="font-mono text-sm font-medium tracking-[0.04em] text-[var(--text-primary)] tabular-nums">
                            {entry.period}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                            {levelLabel}
                          </span>
                        </div>
                      ) : (
                        <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] uppercase">
                          {levelLabel}
                        </span>
                      )}
                    </div>

                    {/* Middle Column: Degree, Specialization, Institution */}
                    <div className="min-w-0 space-y-1 lg:col-span-6">
                      <h3 className="text-[clamp(1.1rem,1.65vw,1.35rem)] leading-[1.28] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                        {entry.degreeOrCredential}
                      </h3>

                      {entry.specialization ? (
                        <p className="text-[0.94rem] leading-[1.45] text-[var(--text-secondary)]">
                          {entry.specialization}
                        </p>
                      ) : null}

                      <p className="text-[0.88rem] leading-[1.45] text-[var(--text-muted)]">
                        {entry.institutionOrBoard}
                        {entry.location ? ` · ${entry.location}` : ""}
                      </p>
                    </div>

                    {/* Right Column: Tabular Score Pill */}
                    <div className="flex flex-col items-start gap-1.5 lg:col-span-3 lg:items-end">
                      <span
                        aria-label={`${entry.scoreLabel}: ${entry.scoreValue}`}
                        className={`inline-flex items-center rounded-full px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.04em] tabular-nums md:text-[13px] ${
                          isUniversity
                            ? "border border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-text)]"
                            : "border border-[var(--border-strong)] bg-[var(--bg-surface)]/75 text-[var(--text-primary)]"
                        }`}
                      >
                        {scoreText}
                      </span>

                      {entry.scoreNote ? (
                        <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                          {entry.scoreNote}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
