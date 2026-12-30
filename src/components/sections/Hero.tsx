"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileClock,
  Github,
  Linkedin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { AegisLatticeFallback } from "@/components/three/AegisLatticeFallback";

gsap.registerPlugin(ScrollTrigger);

const AegisLattice = dynamic(
  () => import("@/components/three/AegisLattice").then((mod) => mod.AegisLattice),
  {
    ssr: false,
    loading: () => <AegisLatticeFallback />,
  }
);

export function Hero() {
  const { scrollTo, reducedMotion } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const [isTabletOrDesktop, setIsTabletOrDesktop] = useState(false);

  const { profile, siteConfig } = portfolioData;
  const hasVerifiedPhoto = Boolean(
    profile.profilePhoto.src && profile.profilePhoto.isVerifiedAuthenticPhoto
  );
  const hasApprovedResume = Boolean(
    profile.resume.filePath &&
      profile.resume.isLatestApproved &&
      siteConfig.privacy.enablePublicResumeDownload
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const syncViewport = () => setIsTabletOrDesktop(mediaQuery.matches);
    syncViewport();
    mediaQuery.addEventListener("change", syncViewport);
    return () => mediaQuery.removeEventListener("change", syncViewport);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const lines = section.querySelectorAll<HTMLElement>("[data-hero-line]");
      const fadeItems =
        section.querySelectorAll<HTMLElement>("[data-hero-fade]");

      if (reducedMotion) {
        if (lines.length > 0) {
          gsap.set(lines, { yPercent: 0, opacity: 1 });
        }
        if (fadeItems.length > 0) {
          gsap.set(fadeItems, { y: 0, opacity: 1 });
        }
      } else {
        if (lines.length > 0) {
          gsap.set(lines, { yPercent: 108, opacity: 1 });
        }
        if (fadeItems.length > 0) {
          gsap.set(fadeItems, { y: 18, opacity: 0 });
        }

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        if (lines.length > 0) {
          tl.to(lines, {
            yPercent: 0,
            duration: 0.95,
            stagger: 0.08,
            clearProps: "transform",
          });
        }

        if (fadeItems.length > 0) {
          tl.to(
            fadeItems,
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.06,
              clearProps: "transform",
            },
            lines.length > 0 ? "-=0.62" : 0
          );
        }
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleScrollToProjects = () => {
    scrollTo("#projects", -64);
  };

  const handleScrollToAbout = () => {
    scrollTo("#about", -64);
  };

  const showInteractive3D = isTabletOrDesktop && !reducedMotion;

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] w-full flex-col overflow-x-clip pt-24 pb-8 md:pt-28 md:pb-10"
    >
      {/* Subtle frameless radial ambient halo behind the lattice area */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[-8%] h-[520px] w-[520px] rounded-full opacity-55 blur-3xl lg:top-[14%] lg:right-[2%]"
        style={{
          background:
            "radial-gradient(circle, rgba(119, 87, 232, 0.14) 0%, rgba(231, 230, 240, 0) 68%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-5 md:px-8 xl:px-12">
        {/* Asymmetric Hero Grid */}
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* Left Editorial Column (7 cols) */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* 1. Split-Pill Eyebrow */}
            <div className="eyebrow-pill mb-6 md:mb-7" data-hero-fade>
              <span className="eyebrow-pill-tag">02</span>
              <span>Cybersecurity Engineer · Security Researcher</span>
            </div>

            {/* 2. Large Editorial Headline with Masked Line Reveals */}
            <h1
              id="hero-heading"
              className="text-[clamp(2.65rem,5.8vw,5.1rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[var(--text-primary)]"
            >
              <span className="-mb-[0.06em] block overflow-hidden pb-[0.06em]">
                <span className="block will-change-transform" data-hero-line>
                  {profile.heroHeadline.line1}
                </span>
              </span>
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="block will-change-transform" data-hero-line>
                  {profile.heroHeadline.line2Prefix}
                  <em className="font-serif-italic pr-[0.08em] font-normal text-[var(--accent-primary)]">
                    {profile.heroHeadline.line2Emphasis}
                  </em>
                  {profile.heroHeadline.line2Suffix}
                </span>
              </span>
            </h1>

            {/* 3. Supporting Summary (Verbatim) */}
            <p
              data-hero-fade
              className="mt-6 max-w-[58ch] text-[clamp(0.98rem,1.2vw,1.125rem)] leading-[1.65] text-[var(--text-secondary)] md:mt-7"
            >
              {profile.supportingSummary}
            </p>

            {/* 4. Identity Strip */}
            <div
              data-hero-fade
              className="mt-8 flex items-start gap-4 border-t border-[var(--border-subtle)] pt-6 sm:items-center md:mt-9 md:gap-5"
            >
              <div className="flex shrink-0 flex-col items-center">
                <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] md:h-[72px] md:w-[72px]">
                  {hasVerifiedPhoto && profile.profilePhoto.src ? (
                    <Image
                      src={profile.profilePhoto.src}
                      alt={profile.profilePhoto.alt}
                      fill
                      sizes="(min-width: 768px) 72px, 64px"
                      priority
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <span
                        aria-hidden="true"
                        className="font-sans text-xl font-semibold tracking-[-0.04em] text-[var(--text-primary)] md:text-2xl"
                      >
                        {profile.monogram}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                      />
                    </>
                  )}
                </div>
                {!hasVerifiedPhoto && (
                  <span className="mt-1.5 font-mono text-[9.5px] tracking-[0.06em] whitespace-nowrap text-[var(--text-muted)] uppercase">
                    Photo pending
                  </span>
                )}
              </div>

              <div className="min-w-0 pt-0.5 sm:pt-0">
                <p className="text-base font-semibold tracking-[-0.015em] text-[var(--text-primary)] md:text-[1.0625rem]">
                  {profile.fullName}
                </p>
                <p className="mt-1 text-[0.875rem] leading-[1.5] text-[var(--text-secondary)]">
                  {profile.identityRoles.join(" · ")}
                </p>
              </div>
            </div>

            {/* 5. Action Row */}
            <div
              data-hero-fade
              className="mt-7 flex flex-wrap items-center gap-3 md:mt-8"
            >
              {/* Primary CTA: View My Work */}
              <button
                type="button"
                onClick={handleScrollToProjects}
                aria-label="View My Work — jump to Featured Projects"
                className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full bg-[var(--cta-bg)] px-6 text-sm font-medium text-[var(--cta-text)] transition-colors duration-300 hover:bg-[var(--cta-hover-bg)] hover:text-[var(--cta-hover-text)]"
              >
                <span>View My Work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              {/* Resume: Active Download Only When Approved PDF Is Provided; Otherwise Inactive */}
              {hasApprovedResume && profile.resume.filePath ? (
                <a
                  href={profile.resume.filePath}
                  download="Sakshi-Wadgaokar-Resume.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--accent-text)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="Resume is currently being prepared"
                  className="inline-flex min-h-[44px] cursor-not-allowed items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 px-5 text-sm font-medium text-[var(--text-muted)] select-none"
                >
                  <FileClock className="h-4 w-4 opacity-75" aria-hidden="true" />
                  <span>{profile.resume.statusLabel}</span>
                </span>
              )}

              {/* LinkedIn */}
              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-4 text-sm font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface)] hover:text-[var(--accent-text)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                  aria-hidden="true"
                />
              </a>

              {/* GitHub (Verified) */}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-4 text-sm font-medium text-[var(--text-primary)] transition-colors duration-300 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface)] hover:text-[var(--accent-text)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Frameless 3D Lattice Column (5 cols) */}
          <div
            data-hero-fade
            className="flex items-center justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center sm:max-w-[380px] lg:h-[min(62vh,540px)] lg:max-w-none">
              {showInteractive3D ? (
                <AegisLattice scrollProgressRef={scrollProgressRef} />
              ) : (
                <AegisLatticeFallback />
              )}
            </div>
          </div>
        </div>

        {/* 6. Bottom Scroll Instruction Row */}
        <div
          data-hero-fade
          className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--border-subtle)]/80 pt-5 md:mt-10"
        >
          <button
            type="button"
            onClick={handleScrollToAbout}
            className="group inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span>Scroll to explore.</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/75 transition-colors duration-300 group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-text)]">
              <ArrowDown
                className="animate-cue-drift h-3.5 w-3.5"
                aria-hidden="true"
              />
            </span>
          </button>

          <p className="hidden font-mono text-[11px] tracking-[0.08em] text-[var(--text-muted)] uppercase sm:block">
            M.Tech · VIT Bhopal · 2026–2028
          </p>
        </div>
      </div>
    </section>
  );
}
