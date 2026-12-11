import type { Metadata } from "next";

export type SiteLanguage = "nb" | "en";

export const siteUrl = process.env.SITE_URL?.replace(/\/$/, "");
export const canIndexSite = Boolean(siteUrl && process.env.SITE_INDEXABLE === "true");
const basePath = process.env.GITHUB_PAGES === "true" ? "/kvernmo-halibut" : "";

const pageInfo = {
  nb: {
    path: "/",
    title: "Båtturer og hvalsafari på Altafjorden | Kvernmo Halibut",
    description: "Opplev Altafjorden med Joelma, en Nauticat 525 motorseiler. Bestill tur med lokal skipper eller spør om båtleie uten mannskap.",
    locale: "nb_NO",
    imageAlt: "Joelma på seilas på Altafjorden",
  },
  en: {
    path: "/en/",
    title: "Boat trips and whale watching in Altafjord | Kvernmo Halibut",
    description: "Explore Altafjord aboard Joelma, a Nauticat 525 motor sailer. Book a trip with a local skipper or ask about an uncrewed rental.",
    locale: "en_GB",
    imageAlt: "Joelma sailing on Altafjord in Northern Norway",
  },
} satisfies Record<SiteLanguage, { path: string; title: string; description: string; locale: string; imageAlt: string }>;

export function getSiteMetadata(language: SiteLanguage): Metadata {
  const page = pageInfo[language];
  const canonical = siteUrl ? new URL(page.path, `${siteUrl}/`) : undefined;
  const norwegianUrl = siteUrl ? new URL("/", `${siteUrl}/`).toString() : undefined;
  const englishUrl = siteUrl ? new URL("/en/", `${siteUrl}/`).toString() : undefined;
  const socialImage = siteUrl ? new URL("/images/joelma-seilas.webp", `${siteUrl}/`).toString() : undefined;

  return {
    ...(siteUrl ? { metadataBase: new URL(`${siteUrl}/`) } : {}),
    title: page.title,
    description: page.description,
    icons: { icon: { url: `${basePath}/favicon.svg`, type: "image/svg+xml" } },
    ...(canonical && norwegianUrl && englishUrl
      ? {
          alternates: {
            canonical,
            languages: { "nb-NO": norwegianUrl, en: englishUrl, "x-default": norwegianUrl },
          },
        }
      : {}),
    robots: {
      index: canIndexSite,
      follow: canIndexSite,
      googleBot: canIndexSite
        ? {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          }
        : { index: false, follow: false },
    },
    openGraph: {
      type: "website",
      siteName: "Kvernmo Halibut",
      title: page.title,
      description: page.description,
      locale: page.locale,
      alternateLocale: language === "nb" ? ["en_GB"] : ["nb_NO"],
      ...(socialImage ? { images: [{ url: socialImage, alt: page.imageAlt }] } : {}),
      ...(canonical ? { url: canonical } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      ...(socialImage ? { images: [{ url: socialImage, alt: page.imageAlt }] } : {}),
    },
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}
