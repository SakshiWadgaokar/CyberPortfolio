import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: portfolioData.siteConfig.siteTitle,
    short_name: "Sakshi W.",
    description: portfolioData.siteConfig.metaDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#E7E6F0",
    theme_color: "#E7E6F0",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
