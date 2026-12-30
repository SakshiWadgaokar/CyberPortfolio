import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioData, type ProjectEntry } from "@/data/portfolio";
import { Navbar } from "@/components/layout/Navbar";
import { AmbientAudioToggle } from "@/components/ui/AmbientAudioToggle";
import { ProjectSchematic } from "@/components/projects/ProjectSchematic";

export const dynamicParams = false;

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

function getProjectBySlug(slug: string): {
  project: ProjectEntry;
  index: number;
} | null {
  const index = portfolioData.featuredProjects.findIndex(
    (entry) => entry.slug === slug
  );
  if (index === -1) return null;
  return { project: portfolioData.featuredProjects[index], index };
}

export function generateStaticParams(): Array<{ slug: string }> {
  return portfolioData.featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const match = getProjectBySlug(slug);
  if (!match) {
    return {
      title: `Project Not Found | ${portfolioData.profile.fullName}`,
    };
  }

  const { project } = match;
  const projectPath = `/projects/${project.slug}`;
  return {
    title: `${project.title} — ${project.subtitle} | ${portfolioData.profile.fullName}`,
    description: project.shortIntro,
    alternates: {
      canonical: projectPath,
    },
    openGraph: {
      title: `${project.title} | ${portfolioData.profile.fullName}`,
      description: project.shortIntro,
      type: "article",
      url: projectPath,
      siteName: "Sakshi Wadgaokar",
      locale: portfolioData.siteConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${portfolioData.profile.fullName}`,
      description: project.shortIntro,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const match = getProjectBySlug(slug);
  if (!match) {
    notFound();
  }

  const { project, index } = match;
  const { featuredProjects, profile, contactSection } = portfolioData;
  const total = featuredProjects.length;
  const prevProject = featuredProjects[(index - 1 + total) % total];
  const nextProject = featuredProjects[(index + 1) % total];

  const projectPath = `/projects/${project.slug}`;
  const projectUrl = portfolioData.siteConfig.canonicalUrl
    ? `${portfolioData.siteConfig.canonicalUrl.replace(/\/$/, "")}${projectPath}`
    : projectPath;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    alternateName: project.subtitle,
    description: project.shortIntro,
    url: projectUrl,
    applicationCategory: project.category,
    keywords: project.techStack.join(", "),
    author: {
      "@type": "Person",
      name: profile.fullName,
      sameAs: [profile.linkedInUrl, profile.githubUrl],
    },
  };

  const statusBadgeClass: Record<string, string> = {
    completed:
      "border-[var(--badge-success-border)] bg-[var(--badge-success-bg)] text-[var(--badge-success-text)]",
    prototype:
      "border-[var(--badge-leadership-border)] bg-[var(--badge-leadership-bg)] text-[var(--badge-leadership-text)]",
    research:
      "border-[var(--badge-research-border)] bg-[var(--badge-research-bg)] text-[var(--badge-research-text)]",
  };
  const badgeClasses =
    statusBadgeClass[project.status] ?? statusBadgeClass.completed;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />

      <main id="main-content" className="relative z-10 pt-24 pb-16">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 xl:px-12">
          {/* Back Link */}
          <div className="mb-10 md:mb-12">
            <Link
              href="/#projects"
              className="inline-flex min-h-[40px] items-center gap-2 font-mono text-xs tracking-[0.08em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent-text)]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Back to Featured Projects</span>
            </Link>
          </div>

          {/* Case Study Header */}
          <header className="mb-10 space-y-5 md:mb-14">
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
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase ${badgeClasses}`}
              >
                {project.statusLabel}
              </span>
            </div>

            <h1 className="max-w-[18ch] text-balance break-words text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[var(--text-primary)]">
              {project.title}
            </h1>

            <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--text-secondary)] md:text-xl">
              {project.subtitle}
            </p>
          </header>

          {/* Metadata Hairline Strip */}
          <dl className="mb-10 grid grid-cols-2 border-y border-[var(--border-subtle)] md:mb-14 lg:grid-cols-4">
            <div className="border-r border-b border-[var(--border-subtle)] py-5 pr-4 lg:border-b-0 lg:pr-6">
              <dt className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Status
              </dt>
              <dd
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.06em] uppercase ${badgeClasses}`}
              >
                {project.statusLabel}
              </dd>
            </div>

            <div className="border-b border-[var(--border-subtle)] py-5 pl-4 lg:border-r lg:border-b-0 lg:px-6">
              <dt className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Category
              </dt>
              <dd className="text-sm leading-snug font-medium text-[var(--text-primary)]">
                {project.category}
              </dd>
            </div>

            <div className="border-r border-[var(--border-subtle)] py-5 pr-4 lg:px-6">
              <dt className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Focus / Stack
              </dt>
              <dd className="text-sm leading-snug font-medium text-[var(--text-primary)]">
                {project.techStack.length} Core Areas
                <span className="mt-0.5 block font-mono text-[11px] font-normal text-[var(--text-secondary)]">
                  {project.techStack.slice(0, 2).join(" · ")}
                </span>
              </dd>
            </div>

            <div className="py-5 pl-4 lg:pl-6">
              <dt className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                Code
              </dt>
              <dd>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:decoration-[var(--accent-primary)]"
                >
                  <span>GitHub Profile</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5"
                    strokeWidth={1.85}
                    aria-hidden="true"
                  />
                </a>
              </dd>
            </div>
          </dl>

          {/* Full-Width Technical Architecture Schematic */}
          <div className="mb-14 md:mb-20">
            <ProjectSchematic projectId={project.id} title={project.title} />
          </div>

          {/* Editorial Narrative Column */}
          <div className="mx-auto max-w-[780px] space-y-14 md:space-y-16">
            {/* 01 / Problem Statement */}
            <section aria-labelledby="problem-heading" className="space-y-4">
              <p className="font-mono text-xs tracking-[0.1em] text-[var(--accent-text)] uppercase">
                01 / Problem Statement
              </p>
              <h2
                id="problem-heading"
                className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] md:text-3xl"
              >
                The Security Challenge
              </h2>
              <p className="text-base leading-[1.75] text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </section>

            {/* 02 / Project Objective */}
            <section
              aria-labelledby="objective-heading"
              className="space-y-4 border-t border-[var(--border-subtle)] pt-12"
            >
              <p className="font-mono text-xs tracking-[0.1em] text-[var(--accent-text)] uppercase">
                02 / Project Objective
              </p>
              <h2
                id="objective-heading"
                className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] md:text-3xl"
              >
                Defensive Goal
              </h2>
              <p className="text-base leading-[1.75] text-[var(--text-secondary)]">
                {project.objective}
              </p>
            </section>

            {/* 03 / Technical Architecture */}
            <section
              aria-labelledby="architecture-heading"
              className="space-y-6 border-t border-[var(--border-subtle)] pt-12"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-[0.1em] text-[var(--accent-text)] uppercase">
                  03 / Technical Architecture
                </p>
                <h2
                  id="architecture-heading"
                  className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] md:text-3xl"
                >
                  System Workflow
                </h2>
              </div>

              <ol className="divide-y divide-[var(--border-subtle)] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                {project.architectureSteps.map((item) => (
                  <li
                    key={item.step}
                    className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[3.5rem_1fr] sm:gap-4 sm:p-6"
                  >
                    <span className="font-mono text-xs font-medium tracking-[0.08em] text-[var(--accent-text)] tabular-nums sm:pt-1">
                      {item.step}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                        {item.label}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* 04 / Implementation Details & Confirmed Context */}
            <section
              aria-labelledby="implementation-heading"
              className="space-y-6 border-t border-[var(--border-subtle)] pt-12"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-[0.1em] text-[var(--accent-text)] uppercase">
                  04 / Implementation Details &amp; Confirmed Context
                </p>
                <h2
                  id="implementation-heading"
                  className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] md:text-3xl"
                >
                  Confirmed Engineering Scope
                </h2>
              </div>

              <ul className="space-y-3 text-base leading-[1.7] text-[var(--text-secondary)]">
                {project.implementationDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              {project.previousNameOrEvolutionNote && (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:p-6">
                  <p className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                    Evolution &amp; Lineage Note
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.previousNameOrEvolutionNote}
                  </p>
                </div>
              )}

              {project.datasetDetails && (
                <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)]/55 p-5 md:p-6">
                  <p className="mb-2 font-mono text-[10px] tracking-[0.12em] text-[var(--accent-text)] uppercase">
                    Documented Dataset
                  </p>
                  <p className="text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                    {project.datasetDetails}
                  </p>
                </div>
              )}

              <div className="space-y-3 pt-2">
                <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                  Technologies &amp; Focus Areas
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 05 / Evaluation & Authenticity Note */}
            <section
              aria-labelledby="evaluation-heading"
              className="space-y-5 border-t border-[var(--border-subtle)] pt-12"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-[0.1em] text-[var(--accent-text)] uppercase">
                  05 / Evaluation &amp; Authenticity Note
                </p>
                <h2
                  id="evaluation-heading"
                  className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] md:text-3xl"
                >
                  Verification Status
                </h2>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:p-7">
                <p className="text-sm leading-[1.75] text-[var(--text-secondary)] md:text-[15px]">
                  {project.evaluationNote}
                </p>
              </div>
            </section>
          </div>

          {/* Previous / Next Project Cyclic Navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-20 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-10 md:mt-24 md:grid-cols-2"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)]"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-[var(--text-muted)] uppercase transition-colors group-hover:text-[var(--accent-text)]">
                <ArrowLeft
                  className="h-3.5 w-3.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                Previous Project · {prevProject.number}
              </span>
              <div>
                <p className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)]">
                  {prevProject.title}
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {prevProject.subtitle}
                </p>
              </div>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-left transition-colors duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-hover)] md:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-[var(--text-muted)] uppercase transition-colors group-hover:text-[var(--accent-text)] md:justify-end">
                Next Project · {nextProject.number}
                <ArrowRight
                  className="h-3.5 w-3.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="text-lg font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)]">
                  {nextProject.title}
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {nextProject.subtitle}
                </p>
              </div>
            </Link>
          </nav>
        </div>
      </main>

      {/* Compact Closing Footer */}
      <footer className="relative z-10">
        <div className="mx-auto max-w-[1360px] px-5 md:px-8 xl:px-12">
          <div className="flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-8 pb-24 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:pr-24 sm:pb-10">
            <p className="font-mono tracking-[0.06em] uppercase">
              {contactSection.footerCopyright}
            </p>
            <Link
              href="/#projects"
              className="font-mono tracking-[0.06em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent-text)]"
            >
              All Projects
            </Link>
          </div>
        </div>
      </footer>

      <AmbientAudioToggle />
    </>
  );
}
