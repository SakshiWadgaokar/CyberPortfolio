"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

function isSafeExternalUrl(url?: string): boolean {
  if (!url) return false;
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

export function CredentialsSection() {
  const { reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);

  const certifications = portfolioData.certifications;
  const research = portfolioData.research;
  const certCountLabel = String(certifications.length).padStart(2, "0");
  const researchCountLabel = String(research.length).padStart(2, "0");

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || reducedMotion) return;

    const ctx = gsap.context(() => {
      const certCards = gsap.utils.toArray<HTMLElement>("[data-cert-card]");
      if (certCards.length > 0) {
        gsap.fromTo(
          certCards,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-cert-grid]",
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      const researchCards = gsap.utils.toArray<HTMLElement>(
        "[data-research-card]"
      );
      if (researchCards.length > 0) {
        gsap.fromTo(
          researchCards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "[data-research-grid]",
              start: "top 84%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="credentials"
      ref={sectionRef}
      aria-labelledby="credentials-heading"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 py-24 md:px-8 md:py-32 lg:py-36 xl:px-12">
        {/* Header */}
        <div className="space-y-5">
          <p className="eyebrow-pill">
            <span className="eyebrow-pill-tag">09</span>
            <span>Certifications &amp; Research</span>
          </p>

          <h2
            id="credentials-heading"
            className="text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
          >
            Credentials &amp;{" "}
            <em className="font-serif-italic font-normal text-[var(--accent-primary)]">
              Research
            </em>
            .
          </h2>
        </div>

        {/* Part A — Certifications (Balanced 6-Column Grid: 3 + 2) */}
        <div className="mt-14 md:mt-16">
          <div className="mb-6 flex items-center gap-4">
            <h3 className="shrink-0 font-mono text-[11px] font-medium tracking-[0.1em] text-[var(--text-secondary)] uppercase tabular-nums">
              Certifications ({certCountLabel})
            </h3>
            <div
              aria-hidden="true"
              className="h-px flex-1 bg-[var(--border-subtle)]"
            />
          </div>

          <ul
            data-cert-grid
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6"
          >
            {certifications.map((cert, index) => {
              const indexLabel = String(index + 1).padStart(2, "0");
              const spanClass =
                index < 3
                  ? "lg:col-span-2"
                  : index === certifications.length - 1
                    ? "md:col-span-2 lg:col-span-3"
                    : "lg:col-span-3";
              const safeCredentialUrl = isSafeExternalUrl(cert.credentialUrl)
                ? cert.credentialUrl
                : undefined;
              const hasOptionalMeta =
                Boolean(cert.completionYear) || Boolean(safeCredentialUrl);

              return (
                <li key={cert.id} data-cert-card className={spanClass}>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] md:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/75 text-[var(--text-secondary)]">
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] tabular-nums">
                          {indexLabel}
                        </span>
                      </div>

                      <p className="mt-6 font-mono text-[10px] font-medium tracking-[0.09em] text-[var(--text-muted)] uppercase md:text-[11px]">
                        {cert.issuer}
                      </p>

                      <h4 className="mt-2 text-[1.15rem] leading-[1.32] font-semibold tracking-[-0.02em] text-[var(--text-primary)] md:text-[1.22rem]">
                        {cert.title}
                      </h4>
                    </div>

                    {hasOptionalMeta ? (
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                        {cert.completionYear ? (
                          <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--text-secondary)] tabular-nums">
                            {cert.completionYear}
                          </span>
                        ) : (
                          <span />
                        )}

                        {safeCredentialUrl ? (
                          <a
                            href={safeCredentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.05em] text-[var(--accent-text)] uppercase transition-colors hover:text-[var(--text-primary)]"
                          >
                            <span>View Credential</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Part B — Research Papers (2 Cards, Honest Pending Disclosure) */}
        <div className="mt-16 md:mt-20">
          <div className="mb-6 flex items-center gap-4">
            <h3 className="shrink-0 font-mono text-[11px] font-medium tracking-[0.1em] text-[var(--text-secondary)] uppercase tabular-nums">
              Research Papers ({researchCountLabel})
            </h3>
            <div
              aria-hidden="true"
              className="h-px flex-1 bg-[var(--border-subtle)]"
            />
          </div>

          <ul
            data-research-grid
            className="grid grid-cols-1 gap-5 lg:grid-cols-2"
          >
            {research.map((paper, index) => {
              const indexLabel = String(index + 1).padStart(2, "0");
              const safePaperUrl = isSafeExternalUrl(paper.doiOrPaperUrl)
                ? paper.doiOrPaperUrl
                : undefined;

              return (
                <li key={paper.id} data-research-card>
                  <article className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[var(--border-pending-dashed)] bg-[var(--bg-surface)]/80 p-6 md:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-2xl border border-[var(--badge-pending-border)] bg-[var(--badge-pending-bg)] px-3 py-1 font-mono text-[10px] leading-snug font-medium tracking-[0.06em] text-[var(--badge-pending-text)] uppercase">
                          <FileText
                            className="h-3 w-3 shrink-0"
                            aria-hidden="true"
                          />
                          <span>
                            Research Paper · Publication Details Pending
                          </span>
                        </span>

                        <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[var(--text-muted)] tabular-nums">
                          {indexLabel}
                        </span>
                      </div>

                      <h4 className="mt-5 text-[clamp(1.18rem,1.8vw,1.42rem)] leading-[1.32] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                        {paper.title}
                      </h4>

                      {paper.abstractSummary ? (
                        <p className="mt-3 text-[0.94rem] leading-[1.6] text-[var(--text-secondary)]">
                          {paper.abstractSummary}
                        </p>
                      ) : null}

                      {paper.individualContribution ? (
                        <p className="mt-3 text-[0.92rem] leading-[1.55] text-[var(--text-secondary)]">
                          {paper.individualContribution}
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-6 border-t border-dashed border-[var(--border-pending-dashed)] pt-4">
                      {paper.venue || paper.publicationYear || safePaperUrl ? (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="font-mono text-[11px] tracking-[0.05em] text-[var(--text-secondary)] tabular-nums">
                            {[paper.venue, paper.publicationYear]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                          {safePaperUrl ? (
                            <a
                              href={safePaperUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-1 font-mono text-[11px] font-medium tracking-[0.05em] text-[var(--accent-text)] uppercase transition-colors hover:text-[var(--text-primary)]"
                            >
                              <span>Paper Link</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>
                      ) : (
                        <p className="text-[0.875rem] leading-[1.55] text-[var(--text-muted)] italic">
                          Publication venue, year, DOI/link, and contribution
                          summary will be added once confirmed.
                        </p>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
