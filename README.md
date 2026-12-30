# Sakshi Wadgaokar — Cybersecurity Portfolio

An editorial cybersecurity portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Designed around authentic technical storytelling, strict privacy/security hygiene, progressive 3D enhancement, and a single centralized content schema.

---

## Overview & Key Features

- **Editorial Light & Dark Modes**: Opens in **Light Mode** by default with an instant **Dark Mode** toggle persisted in `localStorage` (`sw_theme`) and initialized prior to hydration to prevent theme flashing.
- **Layered Ambient Cybersecurity Backdrop**: Subtle, interactive CSS/client ambient background (`AmbientBackground`) paired with theme-aware tokens and typography (`Plus Jakarta Sans`, `Instrument Serif`, and `JetBrains Mono` via `next/font/google`).
- **Procedural 3D Geodesic Shield (*Cryptographic Aegis Lattice*)**: Interactive Three.js / React Three Fiber geodesic lattice (`AegisLattice`) rendered on tablet and desktop viewports (`>= 768px`), with a lightweight static SVG fallback (`AegisLatticeFallback`) for mobile viewports, loading states, and `prefers-reduced-motion` preferences.
- **Smooth Scroll Storytelling**: Lenis smooth scrolling coordinated with GSAP + ScrollTrigger section choreography, including graceful reduced-motion parity.
- **6 Expandable Technical Skill Cards**: Interactive `+` expandable capability cards organized across 6 cybersecurity and engineering domains — intentionally omitting arbitrary proficiency percentages.
- **Infinite Highlights Marquee**: Continuous showcase ribbon highlighting core focus areas and engineering pillars.
- **6 Featured Project Case-Study Pages (`/projects/[slug]`)**: Dedicated detail routes with architecture steps, implementation notes, evaluation context, and schematics (`ProjectSchematic`):
  - `/projects/aegisx`
  - `/projects/android-malware-analysis`
  - `/projects/sca-ueba`
  - `/projects/llm-based-soc-analyst`
  - `/projects/master-vapt-tool`
  - `/projects/neuro-symbolic-cognitive-cyber-graphs`
- **Visually Distinct Experience Tracks**: Timeline differentiating **Entrepreneurship**, **Leadership**, and **Internship** tracks with dedicated visual markers and badges.
- **Education Timeline**: Academic progression covering M.Tech (VIT Bhopal University) and B.E. (Keystone School of Engineering, Pune).
- **Certifications & Research Papers**: Structured credentials catalog and research listing that explicitly marks **2 research papers as pending publication confirmation** (no premature "published" claims or invented venues/DOIs).
- **Hardened Contact API with Honest Fallback**: `POST /api/contact` enforces `application/json`, same-origin checks, bounded UTF-8 body reading (10 KB limit), field validation, control/bidi character sanitization, honeypot + minimum elapsed-time checks, and bounded in-memory IP rate limiting (5 requests / 15 minutes). Sends mail through Resend when `RESEND_API_KEY` is configured; otherwise returns `503` with an honest `mailto:` and copy-message fallback.
- **Active Resume PDF Download**: Serves `public/resume/Sakshi-Wadgaokar-Resume.pdf` with `Cache-Control: public, max-age=3600, must-revalidate` configured in `vercel.json`.
- **Optional Ambient Audio Toggle**: Web Audio API toggle (`AmbientAudioToggle`) that is **muted by default**, automatically suspends on hidden tabs, and cleans up resources on unmount.
- **Accessibility & Motion Parity**: Semantic structure, keyboard-accessible interactive controls, WCAG-conscious contrast across both themes, and full `prefers-reduced-motion` support.
- **Security Headers & Strict CSP**: `next.config.ts` sets `poweredByHeader: false` along with `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `X-DNS-Prefetch-Control`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `15.3.x` (App Router) |
| UI Runtime | React `19.1.x` |
| Language | TypeScript `5.8.x` |
| Styling | Tailwind CSS `4.1.x` (`@tailwindcss/postcss`) |
| Motion & Scrolling | GSAP `3.12.x` + ScrollTrigger, Lenis `1.2.x` |
| 3D Graphics | Three.js `0.175.x`, React Three Fiber `9.1.x`, `@react-three/drei` `10.0.x` |
| Icons | Lucide React `0.503.x` |
| Deployment | Vercel (`bom1` region configured in `vercel.json`) |

---

## Project Structure

```text
portfolio/
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
├── tsconfig.json
├── vercel.json
├── public/
│   └── resume/
│       └── Sakshi-Wadgaokar-Resume.pdf
└── src/
    ├── app/
    │   ├── api/
    │   │   └── contact/
    │   │       └── route.ts
    │   ├── projects/
    │   │   └── [slug]/
    │   │       └── page.tsx
    │   ├── globals.css
    │   ├── icon.svg
    │   ├── layout.tsx
    │   ├── manifest.ts
    │   ├── not-found.tsx
    │   ├── opengraph-image.tsx
    │   ├── page.tsx
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── layout/
    │   │   └── Navbar.tsx
    │   ├── projects/
    │   │   └── ProjectSchematic.tsx
    │   ├── providers/
    │   │   ├── SmoothScrollProvider.tsx
    │   │   └── ThemeProvider.tsx
    │   ├── sections/
    │   │   ├── AboutSection.tsx
    │   │   ├── ContactSection.tsx
    │   │   ├── CredentialsSection.tsx
    │   │   ├── EducationSection.tsx
    │   │   ├── ExperienceSection.tsx
    │   │   ├── Hero.tsx
    │   │   ├── HighlightsMarquee.tsx
    │   │   ├── Loader.tsx
    │   │   ├── ProjectsSection.tsx
    │   │   └── SkillsSection.tsx
    │   ├── three/
    │   │   ├── AegisLattice.tsx
    │   │   └── AegisLatticeFallback.tsx
    │   └── ui/
    │       ├── AmbientAudioToggle.tsx
    │       └── AmbientBackground.tsx
    └── data/
        └── portfolio.ts
```

---

## Central Content Editing Guide

All copy, links, project case studies, skills, experience tracks, education entries, certifications, research entries, and feature flags live in a single file:

- **`src/data/portfolio.ts`**

### Authenticity & Verification Conventions
Each section supports an `audit` metadata object (`state: "verified" | "pending-confirmation"`). Leave unconfirmed dates, venues, DOIs, or metrics unset (`undefined`) until confirmed. Keep `siteConfig.privacy.showPhonePublicly` set to `false` so personal phone numbers stay out of public bundles.

### Adding an Authentic Profile Photograph
Until a verified photo is added, the hero displays the monogram placeholder (`SW`). To enable a portrait:

1. Place your approved photo under `public/images/` (for example, `public/images/profile.webp`).
2. Update `profile.profilePhoto` in `src/data/portfolio.ts`:
   ```ts
   profilePhoto: {
     src: "/images/profile.webp",
     alt: "Sakshi Wadgaokar portrait",
     isVerifiedAuthenticPhoto: true,
   },
   ```
3. Avoid AI-generated portraits; `Hero.tsx` renders the image only when both `src` and `isVerifiedAuthenticPhoto: true` are set.

### Updating or Redacting the Resume PDF
1. Replace `public/resume/Sakshi-Wadgaokar-Resume.pdf` with your updated file (keep the exact filename, or update `profile.resume.filePath` in `src/data/portfolio.ts` accordingly).
2. Update `profile.resume.lastUpdatedLabel` if the revision year changes.
3. **Privacy note**: The PDF is publicly downloadable. If you prefer to keep personal phone numbers or street addresses private, redact them from the PDF before committing or deploying. To temporarily pause public downloads, set `siteConfig.privacy.enablePublicResumeDownload` to `false` in `src/data/portfolio.ts`.

---

## Environment Variables

Copy `.env.example` to `.env.local` for local testing, or configure these keys in **Vercel Project Settings → Environment Variables**.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Public canonical origin (e.g., `https://your-domain.vercel.app`) used for `metadataBase`, canonical URLs, `sitemap.xml`, `robots.txt`, and JSON-LD structured data. Falls back to `http://localhost:3000` when unset. |
| `RESEND_API_KEY` | Optional | Server-only API key for delivering messages through Resend in `POST /api/contact`. When empty or unset, the endpoint returns `503` and the UI honestly falls back to a prefilled `mailto:` link and copy-message action. |
| `CONTACT_FROM_EMAIL` | Optional | Sender address passed to Resend (defaults to `Portfolio Contact <onboarding@resend.dev>`). Replace with a domain-verified sender address before sending to external recipients in production. |

> Never commit `.env` or `.env*.local` files. Both are ignored by `.gitignore`.

---

## Local Setup

### Prerequisites
- **Node.js 20+** (and `npm`)

### Installation & Commands

```bash
npm install
npm run dev        # Start local development server at http://localhost:3000
npm run typecheck  # Run TypeScript type verification (tsc --noEmit)
npm run build      # Create a production build
npm run start      # Serve the production build locally
```

> **Windows PowerShell Note**: If PowerShell script execution policies block `npm` or `npx` shims (`.ps1`), invoke `npm.cmd` and `npx.cmd` instead (for example, `npm.cmd run dev`, `npm.cmd run typecheck`, `npm.cmd run build`, `npx.cmd vercel`).

---

## Vercel Deployment

The repository includes `vercel.json` targeting the Next.js framework and the `bom1` (Mumbai) region, with revalidation caching headers on `/resume/(.*)`.

### Option A: GitHub → Vercel Dashboard (Recommended, Zero CLI)
1. Push this repository to a GitHub repository.
2. Open the Vercel Dashboard and select **Add New → Project**.
3. Import the GitHub repository (Vercel detects Next.js automatically).
4. Add environment variables (`NEXT_PUBLIC_SITE_URL`, and optionally `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`).
5. Click **Deploy**. Subsequent pushes to your production branch deploy automatically.

### Option B: Vercel CLI
```bash
npx vercel         # Link project and deploy a preview URL
npx vercel --prod  # Deploy directly to production
```
On Windows PowerShell, use `npx.cmd vercel` / `npx.cmd vercel --prod` if needed.

### Post-Deployment Verification Checklist
- [ ] **HTTPS & Redirects**: Verify the site serves over HTTPS with a valid certificate and `upgrade-insecure-requests` active on Vercel.
- [ ] **Security Headers**: Inspect response headers on `/` to confirm `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy` are present (and `X-Powered-By` is absent).
- [ ] **Light / Dark Theme Toggle**: Confirm initial load defaults to Light Mode, toggling switches cleanly to Dark Mode, and reloading preserves the selected theme without flash.
- [ ] **Resume PDF Download**: Confirm `/resume/Sakshi-Wadgaokar-Resume.pdf` downloads cleanly and reflects the latest approved, redacted version.
- [ ] **Metadata & SEO Endpoints**: Verify:
  - `/sitemap.xml` returns the homepage and all 6 `/projects/[slug]` URLs using your production `NEXT_PUBLIC_SITE_URL`.
  - `/robots.txt` allows `/`, disallows `/api/`, and references the production sitemap URL.
  - `/opengraph-image` renders cleanly with no server errors.
- [ ] **Contact API Delivery / Fallback**:
  - With `RESEND_API_KEY` configured: submit a test inquiry and verify inbox receipt.
  - Without `RESEND_API_KEY`: submit a test inquiry and verify the UI surfaces the honest `mailto:` fallback and copy-message action cleanly.
