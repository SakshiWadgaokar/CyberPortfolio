"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const { scrollTo, reducedMotion } = useSmoothScroll();
  const chapters = portfolioData.aboutChapters;
  const totalChapters = chapters.length;
  const totalLabel = String(totalChapters).padStart(2, "0");

  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const chaptersWrapperRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const verticalProgressRef = useRef<HTMLDivElement | null>(null);
  const horizontalProgressRef = useRef<HTMLDivElement | null>(null);

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const discreteProgress = (activeIndex + 1) / totalChapters;

  // Keep progress bars synced discretely when reduced motion is enabled
  useEffect(() => {
    if (!reducedMotion) return;
    if (verticalProgressRef.current) {
      verticalProgressRef.current.style.transform = `scaleY(${discreteProgress})`;
    }
    if (horizontalProgressRef.current) {
      horizontalProgressRef.current.style.transform = `scaleX(${discreteProgress})`;
    }
  }, [reducedMotion, discreteProgress]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const wrapperEl = chaptersWrapperRef.current;
    if (!sectionEl || !wrapperEl) return;

    const ctx = gsap.context(() => {
      // Per-chapter ScrollTrigger to sync active index on scroll down and up
      chapterRefs.current.forEach((chapterEl, index) => {
        if (!chapterEl) return;

        ScrollTrigger.create({
          trigger: chapterEl,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });

      if (reducedMotion) return;

      // Ensure bars start cleanly at current progress ratio
      const applyProgress = (progress: number) => {
        const clamped = Math.max(0.08, Math.min(1, progress));
        if (verticalProgressRef.current) {
          gsap.set(verticalProgressRef.current, { scaleY: clamped });
        }
        if (horizontalProgressRef.current) {
          gsap.set(horizontalProgressRef.current, { scaleX: clamped });
        }
      };

      applyProgress(1 / totalChapters);

      // Continuous ScrollTrigger driving both vertical (desktop) and horizontal (mobile/tablet) bars
      ScrollTrigger.create({
        trigger: wrapperEl,
        start: "top 65%",
        end: "bottom 55%",
        onUpdate: (self) => {
          applyProgress(self.progress);
        },
        onRefresh: (self) => {
          if (self.progress > 0) {
            applyProgress(self.progress);
          }
        },
        onLeave: () => {
          applyProgress(1);
          setActiveIndex(totalChapters - 1);
        },
        onLeaveBack: () => {
          applyProgress(1 / totalChapters);
          setActiveIndex(0);
        },
      });

      // Desktop-only subtle scroll reveal animation (skipped on mobile & reduced motion)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        chapterRefs.current.forEach((chapterEl) => {
          if (!chapterEl) return;
          const inner = chapterEl.querySelector<HTMLElement>(
            "[data-chapter-reveal]"
          );
          if (!inner) return;

          gsap.fromTo(
            inner,
            { y: 28, opacity: 0.35 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: chapterEl,
                start: "top 86%",
                end: "top 54%",
                once: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion, totalChapters]);

  const handleJumpToChapter = (index: number, chapterId: string) => {
    setActiveIndex(index);
    scrollTo(`#chapter-${chapterId}`, -110);
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 py-24 md:px-8 md:py-32 lg:py-36 xl:px-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Sticky Rail (Desktop) / Section Header (Mobile & Tablet) */}
          <div className="mb-8 lg:sticky lg:top-28 lg:col-span-4 lg:mb-0 lg:self-start">
            <div className="space-y-5">
              <p className="eyebrow-pill">
                <span className="eyebrow-pill-tag">03</span>
                <span>About Me</span>
              </p>

              <h2
                id="about-heading"
                className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
              >
                The path into{" "}
                <em className="font-serif-italic font-normal text-[var(--accent-primary)]">
                  security
                </em>
                .
              </h2>
            </div>

            {/* Desktop Live Chapter Counter + Vertical Progress + Index Nav */}
            <div className="mt-10 hidden lg:block">
              <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                <span className="font-mono text-[11px] tracking-[0.09em] text-[var(--text-muted)] uppercase">
                  Story Index
                </span>
                <span className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase tabular-nums">
                  Chapter {activeChapter.number} / {totalLabel}
                </span>
              </div>

              <div className="relative pl-6">
                {/* Continuous Vertical Progress Track */}
                <div
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 left-0 w-[2px] overflow-hidden rounded-full bg-[var(--border-subtle)]"
                >
                  <div
                    ref={verticalProgressRef}
                    className="h-full w-full origin-top rounded-full bg-[var(--accent-primary)] will-change-transform"
                    style={{ transform: `scaleY(${1 / totalChapters})` }}
                  />
                </div>

                <nav aria-label="About story chapters">
                  <ul className="space-y-1.5">
                    {chapters.map((chapter, index) => {
                      const isActive = index === activeIndex;
                      return (
                        <li key={chapter.id}>
                          <button
                            type="button"
                            aria-current={isActive ? "step" : undefined}
                            onClick={() =>
                              handleJumpToChapter(index, chapter.id)
                            }
                            className={`group flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-300 ${
                              isActive
                                ? "bg-[var(--bg-surface)]/85 text-[var(--text-primary)]"
                                : "text-[var(--text-muted)] hover:bg-[var(--bg-surface)]/45 hover:text-[var(--text-primary)]"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                                isActive
                                  ? "scale-110 bg-[var(--accent-primary)]"
                                  : "scale-75 bg-[var(--border-strong)] group-hover:bg-[var(--accent-primary)]/60"
                              }`}
                            />
                            <span
                              className={`font-mono text-[11px] tracking-[0.06em] tabular-nums transition-colors ${
                                isActive
                                  ? "font-medium text-[var(--accent-text)]"
                                  : "text-[var(--text-muted)]"
                              }`}
                            >
                              {chapter.number}
                            </span>
                            <span
                              className={`truncate text-sm tracking-[-0.01em] transition-colors ${
                                isActive
                                  ? "font-semibold text-[var(--text-primary)]"
                                  : "font-normal"
                              }`}
                            >
                              {chapter.title}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </div>
          </div>

          {/* Right Progressive Chapters Column */}
          <div className="lg:col-span-8">
            {/* Compact Sticky Mobile & Tablet Chapter Indicator */}
            <div
              aria-hidden="true"
              className="sticky top-16 z-20 -mx-5 mb-8 border-b border-[var(--border-subtle)] bg-[var(--bg-frosted)] px-5 py-3 backdrop-blur-md md:-mx-8 md:px-8 lg:hidden"
            >
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <p className="flex min-w-0 items-center gap-2 font-mono text-[11px] font-medium tracking-[0.07em] text-[var(--text-primary)] uppercase tabular-nums">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  <span className="shrink-0">
                    {activeChapter.number} / {totalLabel}
                  </span>
                  <span className="text-[var(--text-muted)]">—</span>
                  <span className="truncate font-sans text-xs font-semibold tracking-normal normal-case">
                    {activeChapter.title}
                  </span>
                </p>
                <span className="hidden shrink-0 font-mono text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase sm:inline-block">
                  {activeChapter.focusTag}
                </span>
              </div>

              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                <div
                  ref={horizontalProgressRef}
                  className="h-full w-full origin-left rounded-full bg-[var(--accent-primary)] will-change-transform"
                  style={{ transform: `scaleX(${1 / totalChapters})` }}
                />
              </div>
            </div>

            {/* 6 Editorial Chapters */}
            <div
              ref={chaptersWrapperRef}
              className="space-y-10 md:space-y-14 lg:space-y-20"
            >
              {chapters.map((chapter, index) => {
                const isActive = index === activeIndex;
                const opacityClass =
                  reducedMotion || isActive
                    ? "opacity-100"
                    : "opacity-100 lg:opacity-80 lg:hover:opacity-100";

                return (
                  <article
                    key={chapter.id}
                    id={`chapter-${chapter.id}`}
                    ref={(el) => {
                      chapterRefs.current[index] = el;
                    }}
                    className={`group relative scroll-mt-28 border-t border-[var(--border-subtle)] pt-8 transition-opacity duration-500 ease-[var(--ease-editorial)] md:pt-10 lg:min-h-[24vh] lg:pt-12 ${opacityClass}`}
                  >
                    {/* Subtle Active Top Accent Rule */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-px left-0 h-[2px] w-24 origin-left bg-[var(--accent-primary)] transition-transform duration-500 ease-[var(--ease-editorial)] ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />

                    {/* Inner Reveal Layer (decoupled from outer active opacity cue) */}
                    <div data-chapter-reveal className="space-y-5 md:space-y-6">
                      {/* Chapter Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                              isActive
                                ? "bg-[var(--accent-primary)]"
                                : "bg-[var(--border-strong)]"
                            }`}
                          />
                          <span
                            className={`font-mono text-[11px] font-medium tracking-[0.09em] uppercase tabular-nums transition-colors duration-300 ${
                              isActive
                                ? "text-[var(--accent-text)]"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            Chapter {chapter.number}
                          </span>
                        </div>

                        <span className="inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 font-mono text-[10px] tracking-[0.06em] text-[var(--text-secondary)] uppercase md:text-[11px]">
                          {chapter.focusTag}
                        </span>
                      </div>

                      {/* Chapter Title & Role Label */}
                      <div className="space-y-2">
                        <h3 className="text-[clamp(1.65rem,2.8vw,2.45rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
                          {chapter.title}
                        </h3>
                        <p className="font-mono text-xs tracking-[0.06em] text-[var(--text-muted)] uppercase">
                          {chapter.label}
                        </p>
                      </div>

                      {/* Concise Editorial Narrative */}
                      <p className="max-w-[56ch] text-[clamp(1.02rem,1.25vw,1.18rem)] leading-[1.68] text-[var(--text-secondary)]">
                        {chapter.narrative}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
