import { siteUrl } from "./site-config";
import type { SiteLanguage } from "./site-config";
import { contactDetails, organizationNumber } from "./business-details";

const escapeJsonLd = (json: string) => json.replaceAll("<", String.raw`\u003c`);

export default function BusinessJsonLd({ language }: Readonly<{ language: SiteLanguage }>) {
  if (!siteUrl) return null;

  const rootUrl = new URL("/", `${siteUrl}/`).toString();
  const pageUrl = new URL(language === "en" ? "/en/" : "/", `${siteUrl}/`).toString();
  const organizationId = `${rootUrl}#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Kvernmo Halibut",
        url: rootUrl,
        image: new URL("/images/joelma-seilas.webp", rootUrl).toString(),
        email: contactDetails.email,
        telephone: contactDetails.telephone,
        areaServed: { "@type": "Place", name: "Altafjorden, Finnmark, Norway" },
        identifier: {
          "@type": "PropertyValue",
          propertyID: "Norwegian organization number",
          value: organizationNumber,
        },
        description: language === "en"
          ? "Boat trips and rental aboard Joelma on Altafjord in Northern Norway."
          : "Båtturer og båtleie med Joelma på Altafjorden i Nord-Norge.",
      },
      {
        "@type": "WebSite",
        "@id": `${rootUrl}#website`,
        url: rootUrl,
        name: "Kvernmo Halibut",
        publisher: { "@id": organizationId },
        inLanguage: ["nb-NO", "en"],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        isPartOf: { "@id": `${rootUrl}#website` },
        about: { "@id": organizationId },
        inLanguage: language === "en" ? "en" : "nb-NO",
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeJsonLd(JSON.stringify(data)) }} />;
}
