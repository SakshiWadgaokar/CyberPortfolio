import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pt-24 pb-16 text-center"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <p className="eyebrow-pill mb-6">
            <span className="eyebrow-pill-tag">404</span>
            <span>Not Found</span>
          </p>

          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl md:text-6xl">
            This route is{" "}
            <span className="font-serif-italic font-normal text-[var(--accent-text)]">
              off the map.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            The page you requested does not exist or may have been moved. Return
            to the portfolio overview to explore security engineering projects,
            experience, and research.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--cta-bg)] px-6 text-sm font-medium text-[var(--cta-text)] transition-colors duration-300 hover:bg-[var(--cta-hover-bg)] hover:text-[var(--cta-hover-text)]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
              <span>Return Home</span>
            </Link>

            <Link
              href="/#projects"
              className="inline-flex min-h-[46px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-6 text-sm font-medium text-[var(--text-primary)] backdrop-blur-sm transition-colors duration-300 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)]"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
