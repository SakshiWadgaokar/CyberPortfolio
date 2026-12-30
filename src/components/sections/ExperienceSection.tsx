"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";
import {
  portfolioData,
  type ExperienceCategory,
  type ExperienceEntry,
} from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ORDER: Record<ExperienceCategory, number> = {
  entrepreneurship: 0,
  leadership: 1,
  internship: 2,
};

const CATEGORY_META: Record<
  ExperienceCategory,
  {
    label: string;
    badgeClass: string;
  }
> = {
  entrepreneurship: {
    label: "Entrepreneurship",
    badgeClass:
      "border border-[var(--accent-primary)]/25 bg-[var(--accent-soft)] text-[var(--accent-text)]",
  },
  leadership: {
    label: "Leadership",
    badgeClass: "border border-[var(--badge-leadership-border)] bg-[var(--badge-leadership-bg)] text-[var(--badge-leadership-text)]",
  },
  internship: {
    label: "Internship",
    badgeClass:
      "border border-[var(--border-strong)] bg-transparent text-[var(--text-primary)]",
  },
};

function TimelineNode({ category }: { category: ExperienceCategory }) {
  if (category === "entrepreneurship") {
    return (
      <span
        aria-hidden="true"
        className="block h-3 w-3 rotate-45 bg-[var(--accent-primary)] ring-4 ring-[var(--bg-base)]"
      />
    );
  }

  if (category === "leadership") {
    return (
      <span
        aria-hidden="true"
        className="block h-3.5 w-3.5 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-base)] ring-4 ring-[var(--bg-base)]"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="block h-2.5 w-2.5 rounded-full bg-[var(--text-primary)] ring-4 ring-[var(--bg-base)]"
    />
  );
}

function getConfirmedDuration(entry: ExperienceEntry): string | null {
  if (entry.durationLabel) return entry.durationLabel;
  if (entry.startDate && entry.endDate) {
    return `${entry.startDate} – ${entry.endDate}`;
  }
  if (entry.startDate) return `${entry.startDate}`;
  return null;
}

function getWorkModeLabel(mode?: ExperienceEntry["workMode"]): string | null {
  if (!mode) return null;
  if (mode === "onsite") return "On-site";
  if (mode === "remote") return "Remote";
  return "Hybrid";
}

function getCardClasses(category: ExperienceCategory): string {
  if (category === "entrepreneurship") {
    return "rounded-2xl border border-[var(--accent-primary)]/35 border-l-2 border-l-[var(--accent-primary)] bg-[var(--bg-surface)] p-6 transition-colors duration-300 hover:bg-[var(--bg-surface-hover)] md:p-8";
  }

  if (category === "leadership") {
    return "rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] md:p-8";
  }

  return "border-t border-[var(--border-subtle)] bg-transparent pt-6 pb-3 md:pt-7 md:pb-4";
}

export function ExperienceSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);

  const orderedExperience = [...portfolioData.experience].sort(
    (a, b) => CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category]
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-exp-item]");
      if (items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 78%",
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
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 py-24 md:px-8 md:py-32 lg:py-36 xl:px-12">
        {/* Header Row with Category Legend */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-5">
            <p className="eyebrow-pill">
              <span className="eyebrow-pill-tag">07</span>
              <span>Professional Experience</span>
            </p>

            <h2
              id="experience-heading"
              className="text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
            >
              Experience &amp;{" "}
              <em className="font-serif-italic font-normal text-[var(--accent-primary)]">
                Leadership
              </em>
              .
            </h2>
          </div>

          {/* Inline Category Legend */}
          <ul
            aria-label="Experience category legend"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-4 py-3 sm:rounded-full sm:px-5"
          >
            <li className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] text-[var(--text-secondary)] uppercase">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rotate-45 bg-[var(--accent-primary)]"
              />
              <span>Entrepreneurship</span>
            </li>
            <li className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] text-[var(--text-secondary)] uppercase">
              <span
                aria-hidden="true"
                className="h-3 w-3 shrink-0 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-base)]"
              />
              <span>Leadership</span>
            </li>
            <li className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] text-[var(--text-secondary)] uppercase">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--text-primary)]"
              />
              <span>Internship</span>
            </li>
          </ul>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-14 md:mt-16">
          {/* Continuous Vertical Hairline Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-3 w-px -translate-x-1/2 bg-[var(--border-subtle)] md:left-4"
          />

          <ol className="space-y-6 md:space-y-8">
            {orderedExperience.map((entry) => {
              const meta = CATEGORY_META[entry.category];
              const confirmedDuration = getConfirmedDuration(entry);
              const workModeLabel = getWorkModeLabel(entry.workMode);
              const hasAccomplishments =
                entry.verifiedAccomplishments &&
                entry.verifiedAccomplishments.length > 0;

              return (
                <li
                  key={entry.id}
                  data-exp-item
                  className="relative pl-10 md:pl-14"
                >
                  {/* Node Centered on Hairline Rail */}
                  <div
                    className={`pointer-events-none absolute left-0 flex w-6 items-center justify-center md:w-8 ${
                      entry.category === "internship" ? "top-7" : "top-8"
                    }`}
                  >
                    <TimelineNode category={entry.category} />
                  </div>

                  {/* Role Entry Surface */}
                  <article className={getCardClasses(entry.category)}>
                    {/* Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-mono text-[10px] font-medium tracking-[0.07em] uppercase md:text-[11px] ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>

                        {entry.location ? (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.04em] text-[var(--text-muted)]">
                            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>{entry.location}</span>
                          </span>
                        ) : null}

                        {workModeLabel ? (
                          <span className="font-mono text-[11px] tracking-[0.05em] text-[var(--text-muted)] uppercase">
                            {workModeLabel}
                          </span>
                        ) : null}
                      </div>

                      {confirmedDuration ? (
                        <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--text-secondary)] uppercase tabular-nums">
                          {confirmedDuration}
                        </span>
                      ) : null}
                    </div>

                    {/* Title & Organization Row */}
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-[clamp(1.3rem,2.1vw,1.7rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                          {entry.role}
                        </h3>
                        <p className="text-[0.98rem] font-medium text-[var(--text-secondary)]">
                          {entry.organization}
                        </p>
                      </div>

                      {entry.organizationUrl ? (
                        <a
                          href={entry.organizationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex max-w-full min-w-0 shrink-0 items-center gap-1.5 self-start rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)]/70 px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.04em] text-[var(--accent-text)] transition-colors duration-200 hover:border-[var(--accent-primary)]/60 hover:bg-[var(--accent-soft)]"
                        >
                          <span className="truncate">
                            secureforgetechnologies.com
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>

                    {/* Verified Scope Areas */}
                    <div className="mt-5">
                      <p className="mb-2.5 font-mono text-[10px] font-medium tracking-[0.09em] text-[var(--text-muted)] uppercase">
                        Verified Scope Areas
                      </p>
                      <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                        {entry.verifiedScopeAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-2.5 text-[0.94rem] leading-[1.5] text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                                entry.category === "entrepreneurship"
                                  ? "bg-[var(--accent-primary)]"
                                  : entry.category === "leadership"
                                    ? "bg-[var(--accent-primary)]/75"
                                    : "bg-[var(--border-strong)]"
                              }`}
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Verified Accomplishments (rendered only if confirmed) */}
                    {hasAccomplishments ? (
                      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                        <p className="mb-2 font-mono text-[10px] font-medium tracking-[0.09em] text-[var(--text-muted)] uppercase">
                          Key Outcomes
                        </p>
                        <ul className="space-y-1.5">
                          {entry.verifiedAccomplishments?.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[0.94rem] leading-[1.55] text-[var(--text-primary)]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
