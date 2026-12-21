import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

type Entry = [path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly"];

const pages: Entry[] = [
  ["", 1, "weekly"],
  ["/services", 0.9, "monthly"],
  ["/about", 0.8, "monthly"],
  ["/partners", 0.8, "monthly"],
  ["/contact", 0.8, "yearly"],
  ["/about/leadership", 0.6, "monthly"],
  ["/careers", 0.5, "monthly"],
  ["/privacy-policy", 0.2, "yearly"],
  ["/terms-and-conditions", 0.2, "yearly"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, priority, changeFrequency]) => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
  }));
}
