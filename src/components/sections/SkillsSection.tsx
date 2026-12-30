"use client";

import { useCallback, useEffect, useRef, useState, type TransitionEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";
import { portfolioData, type SkillCategoryCode } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const categories = portfolioData.skillCategories;

  const [openCodes, setOpenCodes] = useState<Set<SkillCategoryCode>>(
    () => new Set<SkillCategoryCode>(["01"])
  );

  const allExpanded = openCodes.size === categories.length;

  const toggleCategory = useCallback((code: SkillCategoryCode) => {
    setOpenCodes((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  }, []);

  const handleToggleAll = useCallback(() => {
    setOpenCodes((prev) => {
      if (prev.size === categories.length) {
        return new Set<SkillCategoryCode>();
      }
      return new Set<SkillCategoryCode>(categories.map((cat) => cat.code));
    });
  }, [categories]);

  const handlePanelTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLDivElement>) => {
      if (event.propertyName === "grid-template-rows") {
        if (refreshTimerRef.current) {
          clearTimeout(refreshTimerRef.current);
        }
        refreshTimerRef.current = setTimeout(() => {
          ScrollTrigger.refresh();
          refreshTimerRef.current = null;
        }, 80);
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      if (refreshTimerRef.current) {
        clearTimeout(refreshTimerRef.current);
        refreshTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".skill-card-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border-subtle)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 xl:px-12">
        {/* Section header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="eyebrow-pill mb-5">
              <span className="eyebrow-pill-tag">04</span>
              <span>Technical Skills</span>
            </div>

            <h2
              id="skills-heading"
              className="text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]"
            >
              Technical{" "}
              <em className="font-serif-italic font-normal text-[var(--accent-primary)]">
                Capabilities
              </em>
              .
            </h2>

            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Practiced competencies across defensive security, tooling,
              infrastructure, development, and AI-powered security systems.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>

        {/* 2-column independent accordion grid */}
        <div className="skills-grid mt-12 grid gap-4 md:mt-14 md:gap-5 lg:grid-cols-2 lg:items-start">
          {categories.map((cat) => {
            const isOpen = openCodes.has(cat.code);
            const triggerId = `skill-trigger-${cat.id}`;
            const panelId = `skill-panel-${cat.id}`;
            const confirmedItems = cat.items.filter(
              (item) => item.confirmedPracticed
            );

            return (
              <article
                key={cat.id}
                className={`skill-card-reveal overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[var(--accent-primary)]/50 bg-[var(--bg-surface-hover)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleCategory(cat.code)}
                  className="group flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors duration-200 sm:px-6 sm:py-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-medium tabular-nums transition-colors duration-200 ${
                          isOpen
                            ? "text-[var(--accent-text)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {cat.code}
                      </span>
                      <span
                        className="h-px w-5 bg-[var(--border-strong)]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--text-muted)] tabular-nums">
                        {confirmedItems.length} practiced
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.015em] text-[var(--text-primary)] sm:text-xl">
                      {cat.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cat.summary}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-[var(--accent-primary)]/40 bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-base)]/60 text-[var(--text-secondary)] group-hover:border-[var(--text-primary)]/40 group-hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Plus
                      size={16}
                      strokeWidth={1.75}
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen || undefined}
                  className="accordion-panel"
                  data-open={isOpen ? "true" : "false"}
                  onTransitionEnd={handlePanelTransitionEnd}
                >
                  <div className="accordion-panel-inner">
                    <div className="border-t border-[var(--border-subtle)] px-5 pt-5 pb-6 sm:px-6">
                      {/* Numbered capability highlights */}
                      <div className="divide-y divide-[var(--border-subtle)]/80">
                        {cat.highlights.map((highlight) => (
                          <div
                            key={`${cat.id}-${highlight.number}`}
                            className="py-4 first:pt-0 last:pb-5"
                          >
                            <div className="flex items-start gap-3.5">
                              <span className="mt-0.5 inline-flex h-6 min-w-[2rem] shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)]/80 px-2 font-mono text-[0.68rem] font-medium tabular-nums text-[var(--accent-text)]">
                                {highlight.number}
                              </span>

                              <div className="min-w-0 flex-1 space-y-2">
                                <h4 className="text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-[0.95rem]">
                                  {highlight.title}
                                </h4>

                                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                                  {highlight.description}
                                </p>

                                <div className="grid gap-1.5 pt-1 text-xs leading-relaxed">
                                  <p className="text-[var(--text-secondary)]">
                                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                                      Application:{" "}
                                    </span>
                                    {highlight.practicalApplication}
                                  </p>
                                  <p className="text-[var(--text-muted)]">
                                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--text-muted)]">
                                      Context:{" "}
                                    </span>
                                    {highlight.relevantContext}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Confirmed practiced skills & tools */}
                      <div className="border-t border-[var(--border-subtle)] pt-4">
                        <p className="mb-3 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                          Confirmed Tools &amp; Competencies
                        </p>
                        <ul
                          className="flex flex-wrap gap-2"
                          aria-label={`${cat.title} practiced skills`}
                        >
                          {confirmedItems.map((item) => (
                            <li
                              key={`${cat.id}-${item.name}`}
                              className="inline-block max-w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/75 px-3 py-1.5 font-mono text-[0.72rem] leading-snug break-words whitespace-normal text-[var(--text-primary)]"
                            >
                              {item.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
