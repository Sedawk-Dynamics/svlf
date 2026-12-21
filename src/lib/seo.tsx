import type { Metadata } from "next";
import { branchDistrict, branches, site } from "@/lib/site";

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "SVL Finance – loans and insurance guidance in Hanumangarh, Rajasthan",
};

const twitterHandle = "@svl_finance";

/**
 * Metadata for one page: title, description, canonical URL and matching Open Graph and Twitter cards.
 * Next.js merges `openGraph` and `twitter` shallowly, so each page sets them in full;
 * otherwise every page would share the home page's social title and description.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  /** Path of the page, such as "/about". */
  path: string;
  /** Use the title as is, without the " | SVL Finance" suffix. */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      site: twitterHandle,
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

/** Renders structured data. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const businessId = `${site.url}/#business`;
export const websiteId = `${site.url}/#website`;

/** The company as a local financial service, plus the website itself. */
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FinancialService",
      "@id": businessId,
      name: site.name,
      legalName: site.legalName,
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: `${site.url}/svl-logo.png`,
      image: `${site.url}${ogImage.url}`,
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "1st Floor, Near Canara Bank, In Front of School No. 2",
        addressLocality: "Nohar",
        addressRegion: "Rajasthan",
        postalCode: "335523",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:30",
      },
      areaServed: [
        { "@type": "AdministrativeArea", name: `${branchDistrict} district, Rajasthan` },
        ...branches.map((b) => ({ "@type": "City", name: `${b.name}, Rajasthan` })),
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "customer service",
        areaServed: "IN",
      },
      sameAs: site.social.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: site.url,
      inLanguage: "en-IN",
      publisher: { "@id": businessId },
    },
  ],
};

/** Breadcrumb trail from the home page, such as [["About us", "/about"], ["Leadership", "/about/leadership"]]. */
export function breadcrumbSchema(trail: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as const, ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${site.url}${path === "/" ? "" : path}`,
    })),
  };
}
