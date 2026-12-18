import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "/",
  site.paths.platform,
  site.paths.solutions,
  site.paths.howItWorks,
  site.paths.pricing,
  site.paths.contact,
  site.paths.privacy,
  site.paths.terms,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
