"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

const NAV_LINKS = [
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Projects", sectionId: "projects" },
  { label: "Experience", sectionId: "experience" },
  { label: "Education", sectionId: "education" },
  { label: "Research", sectionId: "credentials" },
] as const;

const ALL_SPY_SECTIONS = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "credentials",
  "contact",
] as const;

type SpySectionId = (typeof ALL_SPY_SECTIONS)[number];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SpySectionId>("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const elements = ALL_SPY_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleSections = new Set<SpySectionId>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SpySectionId;
          if (entry.isIntersecting) {
            visibleSections.add(id);
          } else {
            visibleSections.delete(id);
          }
        }

        if (visibleSections.size === 0) return;

        for (let i = ALL_SPY_SECTIONS.length - 1; i >= 0; i -= 1) {
          const candidate = ALL_SPY_SECTIONS[i];
          if (visibleSections.has(candidate)) {
            setActiveSection(candidate);
            break;
          }
        }
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleSamePageNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMenuOpen(false);
    if (!isHome) return;
    event.preventDefault();
    scrollTo(`#${sectionId}`, sectionId === "hero" ? 0 : -64);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 h-16 transition-all duration-500 ${
          scrolled || !isHome
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-frosted)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1360px] items-center justify-between px-5 md:px-8 xl:px-12">
          {/* Brand Wordmark */}
          <Link
            href={isHome ? "#hero" : "/"}
            onClick={(e) => {
              if (isHome) handleSamePageNav(e, "hero");
              else setMenuOpen(false);
            }}
            className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.06em] text-[var(--text-primary)] uppercase transition-opacity hover:opacity-75 sm:gap-2.5 sm:text-sm"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-[10px] font-medium text-[var(--accent-text)]">
              {portfolioData.profile.monogram}
            </span>
            <span className="whitespace-nowrap">
              {portfolioData.profile.fullName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = isHome
                ? activeSection === link.sectionId
                : link.sectionId === "projects" && pathname.startsWith("/projects/");

              return (
                <Link
                  key={link.sectionId}
                  href={`/#${link.sectionId}`}
                  aria-current={
                    isCurrent ? (isHome ? "location" : "page") : undefined
                  }
                  onClick={(e) => handleSamePageNav(e, link.sectionId)}
                  className={`relative inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    isCurrent
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? "scale-100 bg-[var(--accent-primary)] opacity-100"
                        : "scale-50 bg-transparent opacity-0"
                    }`}
                  />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Theme Toggle + Contact Pill + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)] backdrop-blur-sm transition-colors duration-300 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)]"
            >
              {theme === "dark" ? (
                <Sun
                  className="h-4 w-4 text-[var(--accent-text)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  className="h-4 w-4 text-[var(--accent-text)]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              )}
              <span className="hidden font-mono text-[10px] tracking-[0.08em] uppercase sm:inline">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>

            <Link
              href="/#contact"
              onClick={(e) => handleSamePageNav(e, "contact")}
              className="hidden min-h-[38px] items-center rounded-full bg-[var(--cta-bg)] px-4 text-xs font-medium tracking-[0.08em] text-[var(--cta-text)] uppercase transition-colors duration-300 hover:bg-[var(--cta-hover-bg)] hover:text-[var(--cta-hover-text)] lg:inline-flex"
            >
              Contact
            </Link>

            <button
              ref={menuToggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        inert={!menuOpen || undefined}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[var(--bg-base)] px-6 pt-24 pb-10 transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
          <p className="eyebrow-pill mb-2">
            <span className="eyebrow-pill-tag">Nav</span>
            <span>Portfolio Sections</span>
          </p>
          {[...NAV_LINKS, { label: "Contact", sectionId: "contact" }].map(
            (link, index) => {
              const isCurrent = isHome
                ? activeSection === link.sectionId
                : link.sectionId === "projects" &&
                  pathname.startsWith("/projects/");

              return (
                <Link
                  key={link.sectionId}
                  href={`/#${link.sectionId}`}
                  tabIndex={menuOpen ? 0 : -1}
                  aria-current={
                    isCurrent ? (isHome ? "location" : "page") : undefined
                  }
                  onClick={(e) => handleSamePageNav(e, link.sectionId)}
                  className="flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-3 text-2xl font-medium tracking-[-0.025em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    0{index + 1}
                  </span>
                </Link>
              );
            }
          )}
        </nav>

        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
          <p className="text-xs text-[var(--text-secondary)]">
            {portfolioData.profile.primaryTagline}
          </p>
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            {portfolioData.profile.email}
          </p>
        </div>
      </div>
    </>
  );
}
