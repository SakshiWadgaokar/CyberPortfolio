import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem('sw_theme')==='dark'){document.documentElement.dataset.theme='dark';}}catch(e){}})();`;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: portfolioData.siteConfig.siteTitle,
  description: portfolioData.siteConfig.metaDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: portfolioData.siteConfig.siteTitle,
    description: portfolioData.siteConfig.metaDescription,
    url: siteUrl,
    siteName: "Sakshi Wadgaokar",
    type: "website",
    locale: portfolioData.siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.siteConfig.siteTitle,
    description: portfolioData.siteConfig.metaDescription,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E7E6F0" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B14" },
  ],
  width: "device-width",
  initialScale: 1,
};

function buildJsonLd() {
  const { profile, siteConfig } = portfolioData;
  const sameAs = [profile.linkedInUrl, profile.githubUrl, profile.secureForgeUrl];

  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.fullName,
      url: siteUrl,
      jobTitle: "Cybersecurity Engineer & Security Researcher",
      email: `mailto:${profile.email}`,
      sameAs,
      affiliation: [
        {
          "@type": "CollegeOrUniversity",
          name: "VIT Bhopal University",
        },
        {
          "@type": "Organization",
          name: "Secure Forge Technologies",
          url: profile.secureForgeUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.siteTitle,
      url: siteUrl,
      description: siteConfig.metaDescription,
    },
  ];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] antialiased transition-colors duration-300">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>
            <AmbientBackground />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
