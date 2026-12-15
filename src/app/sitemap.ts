import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/contact", "/privacy-policy", "/terms-and-conditions"].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
