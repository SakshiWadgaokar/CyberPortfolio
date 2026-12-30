import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Loader } from "@/components/sections/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { HighlightsMarquee } from "@/components/sections/HighlightsMarquee";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { AmbientAudioToggle } from "@/components/ui/AmbientAudioToggle";

export default function HomePage() {
  return (
    <>
      <Loader />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <HighlightsMarquee />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <CredentialsSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-base)]">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-4 pt-8 pr-20 pb-24 pl-5 sm:flex-row sm:items-center sm:pr-24 sm:pb-10 md:pr-24 md:pl-8 xl:pr-24 xl:pl-12">
          <p className="font-mono text-xs tracking-[0.04em] text-[var(--text-muted)]">
            {portfolioData.contactSection.footerCopyright}
          </p>

          <a
            href="#hero"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs tracking-[0.08em] text-[var(--text-secondary)] uppercase transition-colors duration-200 hover:text-[var(--accent-text)]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <AmbientAudioToggle />
    </>
  );
}
