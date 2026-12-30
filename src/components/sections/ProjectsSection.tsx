"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const header = sectionRef.current?.querySelectorAll("[data-projects-header]");
      if (header && header.length > 0) {
        gsap.from(header, {
          y: 22,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            once: true,
          },
        });
      }

      const cards = sectionRef.current?.querySelectorAll("[data-project-card]");
      if (cards && cards.length > 0) {
        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.14,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "[data-projects-list]",
            start: "top 86%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const projectCount = String(portfolioData.featuredProjects.length).padStart(
    2,
    "0"
  );

  const statusBadgeClass: Record<string, string> = {
    completed:
      "border-[var(--badge-success-border)] bg-[var(--badge-success-bg)] text-[var(--badge-success-text)]",
    prototype:
      "border-[var(--badge-leadership-border)] bg-[var(--badge-leadership-bg)] text-[var(--badge-leadership-text)]",
    research:
      "border-[var(--badge-research-border)] bg-[var(--badge-research-bg)] text-[var(--badge-research-text)]",
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="border-t border-[var(--border-subtle)] py-24 md:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-5 md:px-8 xl:px-12">
        {/* Section Header Row */}
        <div className="mb-14 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-5">
            <p data-projects-header className="eyebrow-pill">
              <span className="eyebrow-pill-tag">06</span>
              <span>Featured Projects</span>
            </p>
            <h2
              id="projects-heading"
              data-projects-header
              className="text-[clamp(2.2rem,5vw,4.15rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[var(--text-primary)]"
            >
              Engineered{" "}
              <em className="font-serif-italic font-normal text-[var(--accent-primary)]">
                Defenses
              </em>
              .
            </h2>
          </div>

          <p
            data-projects-header
            className="font-mono text-xs tracking-[0.1em] text-[var(--text-muted)] uppercase"
          >
            [{projectCount} PROJECTS]
          </p>
        </div>

        {/* Full-Width Stacked Editorial Project Cards */}
        <div data-projects-list className="space-y-6 md:space-y-8">
          {portfolioData.featuredProjects.map((project) => (
            <article
              key={project.id}
              data-project-card
              className="group relative grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10"
            >
              {/* Narrative Column (7 cols desktop, stacks below schematic on mobile) */}
              <div className="order-2 flex min-w-0 flex-col justify-between gap-6 lg:order-1 lg:col-span-7">
                <div className="space-y-4">
                  {/* Meta Row */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent-text)] tabular-nums">
                      {project.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-3 w-px bg-[var(--border-strong)]"
                    />
                    <span className="font-mono text-[11px] tracking-[0.08em] text-[var(--text-secondary)] uppercase">
                      {project.category}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${
                        statusBadgeClass[project.status] ?? statusBadgeClass.completed
                      }`}
                    >
                      {project.statusLabel}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="space-y-2">
                    <h3 className="text-balance break-words text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.1] font-semibold tracking-[-0.03em] text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent-text)]">
                      {project.title}
                    </h3>
                    <p className="text-base font-medium text-[var(--text-secondary)] md:text-lg">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Short Intro */}
                  <p className="max-w-[58ch] text-sm leading-relaxed text-[var(--text-secondary)] md:text-[15px]">
                    {project.shortIntro}
                  </p>
                </div>

                {/* Tech Pills + CTA */}
                <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-end sm:justify-between">
                  <ul
                    aria-label={`${project.title} focus areas`}
                    className="flex flex-wrap gap-2"
                  >
                    {project.techStack.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-base)]/75 px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--cta-bg)] bg-[var(--cta-bg)] px-5 text-xs font-medium tracking-[0.08em] text-[var(--cta-text)] uppercase transition-colors duration-300 after:absolute after:inset-0 group-hover:border-[var(--cta-hover-bg)] group-hover:bg-[var(--cta-hover-bg)] group-hover:text-[var(--cta-hover-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)]"
                  >
                    <span>View Details</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Schematic Column (5 cols desktop, stacks above narrative on mobile) */}
              <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
                <div className="transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.02]">
                  <ProjectSchematic
                    projectId={project.id}
                    title={project.title}
                    compact
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
