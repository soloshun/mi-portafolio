import type { Metadata } from "next";
import { certifications, coauthored, paper, site } from "./site";
import { journey, plain } from "./gallery";

/**
 * What search engines read: who Solomon is, and how he connects to Deepfield.
 *
 * Deepfield's own site describes its founder and itself with these two IDs. Using the same ones
 * here tells search engines that both sites mean the same person and the same company.
 */
const DEEPFIELD = "https://www.deepfield.africa";
const me = { "@id": `${DEEPFIELD}/#founder` };
const deepfield = { "@id": `${DEEPFIELD}/#organization` };
const website = { "@id": `${site.url}/#website` };

const person = {
  "@type": "Person",
  ...me,
  name: site.name,
  givenName: "Solomon",
  familyName: "Eshun",
  alternateName: ["Solo Shun", "soloshun"],
  description: site.description,
  jobTitle: ["Founder of Deepfield", "Machine Learning Engineer"],
  url: `${site.url}/`,
  image: `${site.url}/img/speaking.jpeg`,
  email: site.email,
  worksFor: [deepfield, { "@type": "Organization", name: "Noeud", url: "https://www.getnoeud.com/" }],
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Cape Coast", url: "https://ucc.edu.gh/" },
  hasCredential: certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.name,
    url: c.href,
    credentialCategory: "certification",
    recognizedBy: { "@type": "Organization", name: "Databricks", url: "https://www.databricks.com/" },
  })),
  knowsAbout: [
    "Data infrastructure",
    "Data engineering",
    "Artificial intelligence",
    "Machine learning",
    "MLOps",
    "AI agents",
    "Root cause analysis",
    "Self-healing data pipelines",
    "African data",
  ],
  sameAs: site.links.map((l) => l.href),
};

const organization = {
  "@type": "Organization",
  ...deepfield,
  name: "Deepfield",
  alternateName: ["Open Deepfield Labs", "Deepfield Africa"],
  url: `${DEEPFIELD}/`,
  logo: `${DEEPFIELD}/logo.png`,
  description: "Deepfield is a data and AI infrastructure company.",
  foundingDate: "2026",
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  founder: me,
};

const papers = [paper, ...coauthored].map((p, i) => ({
  "@type": "ScholarlyArticle",
  headline: p.name,
  url: p.href,
  datePublished: p.published,
  // The first paper is his own; on the rest he is one of several authors.
  ...(i === 0 ? { author: me } : { contributor: me }),
}));

/** On every page. */
export const everywhere = [
  person,
  organization,
  { "@type": "WebSite", ...website, name: site.name, url: `${site.url}/`, inLanguage: "en", publisher: me },
];

/** On the home page. */
export const profile = [
  {
    "@type": "ProfilePage",
    "@id": `${site.url}/#profile`,
    url: `${site.url}/`,
    name: site.title,
    isPartOf: website,
    mainEntity: me,
    about: [me, deepfield],
  },
  ...papers,
];

/** On the photos page. */
export const album = [
  {
    "@type": "ImageGallery",
    "@id": `${site.url}/gallery#gallery`,
    url: `${site.url}/gallery`,
    name: site.gallery.title,
    description: site.gallery.description,
    isPartOf: website,
    about: me,
    image: journey.flatMap(({ year, photos }) =>
      photos.map((p) => ({
        "@type": "ImageObject",
        contentUrl: site.url + p.src,
        caption: `${plain(p.caption)} ${year}.`,
        width: p.width,
        height: p.height,
      })),
    ),
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Galería", item: `${site.url}/gallery` },
    ],
  },
];

/** The card shown when a page is shared. */
export const card = (title: string, description: string): Metadata["openGraph"] => ({
  url: "./",
  siteName: site.name,
  locale: "en",
  title,
  description,
  images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Solomon Eshun. In search of the unknown." }],
});
