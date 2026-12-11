import type { MetadataRoute } from "next";
import { canIndexSite, siteUrl } from "./site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!canIndexSite || !siteUrl) return [];

  const norwegianUrl = `${siteUrl}/`;
  const englishUrl = `${siteUrl}/en/`;
  const languages = { "nb-NO": norwegianUrl, en: englishUrl, "x-default": norwegianUrl };

  return [
    { url: norwegianUrl, alternates: { languages } },
    { url: englishUrl, alternates: { languages } },
  ];
}
