/** Everything the page says. Change the words here; the page follows. */

export const site = {
  name: "Solomon Eshun",
  url: "https://solomoneshun.vercel.app",
  title: "Solomon Eshun, founder of Deepfield",
  description:
    "Solomon Eshun is the founder of Deepfield, a data and AI infrastructure company. He works in data, science and AI, and studies why systems fail.",
  email: "solomon@deepfield.africa",
  gmail: "solomoneshun373@gmail.com",
  cv: "/SolomonEshun_Resume_AI_ML_Engineer.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/solomon-eshun-788568317" },
    { label: "GitHub", href: "https://github.com/soloshun" },
    { label: "Medium", href: "https://medium.com/@soloshun" },
  ],
};

export type Row = { title: string; note?: string; when: string; href: string };

/** Most recent first. One plain line each; the detail belongs in the CV. */
export const work: Row[] = [
  {
    title: "Noeud",
    note: "Founding machine learning engineer. Forecasting currency risk.",
    when: "2026 to now",
    href: "https://www.getnoeud.com/",
  },
  {
    title: "Lumis",
    note: "Independent research. AI that finds out why systems fail.",
    when: "2026 to now",
    href: "https://lumis.qadimlabs.com/",
  },
  {
    title: "EnBW",
    note: "MLOps engineer, through Ishango.ai. Keeping data and AI running.",
    when: "2026",
    href: "https://www.enbw.com/company/",
  },
  {
    title: "MinoHealth AI Labs",
    note: "Machine learning engineer. AI agents for biology research.",
    when: "2024 to 2025",
    href: "https://minohealth.ai/",
  },
  {
    title: "KaraAgro AI",
    note: "AI engineer and drone pilot. Finding crop disease from the air.",
    when: "2025",
    href: "https://karaagro.com/",
  },
];

export const certifications = [
  {
    label: "data engineering",
    href: "https://credentials.databricks.com/cfb933ea-691c-41ef-bc2f-196cf568008a",
  },
  {
    label: "machine learning",
    href: "https://credentials.databricks.com/2d46eea5-86bb-4f6a-b7e5-c2ebed3cfe00",
  },
];

export const paper: Row = {
  title: "Agentic self-healing for data and AI pipelines",
  note: "First author. How AI can find, fix and check a broken pipeline safely.",
  when: "2026",
  href: "https://doi.org/10.48550/arXiv.2608.01955",
};

/** Co-authored preprints, all from the same research agent. */
export const coauthored = [
  { label: "finding antigens", href: "https://doi.org/10.64898/2025.12.17.694980" },
  { label: "new antibiotics", href: "https://www.biorxiv.org/content/10.1101/2025.08.21.671656v1" },
  { label: "malaria antibodies", href: "https://www.biorxiv.org/content/10.1101/2025.02.12.637967v1" },
  { label: "the risk of misuse", href: "https://arxiv.org/abs/2505.17154" },
];

/** Three at most: the pieces that explain the big picture. The rest live on Deepfield and Lumis. */
export const writing: Row[] = [
  {
    title: "The five layers of Deepfield",
    note: "What Deepfield is building, from the ground up.",
    when: "Dec 2026",
    href: "https://www.deepfield.africa/research/the-five-layers/",
  },
  {
    title: "The missing continent",
    note: "Why AI struggles in Africa.",
    when: "Nov 2026",
    href: "https://www.deepfield.africa/research/the-missing-continent/",
  },
  {
    title: "Did it look, or did it guess?",
    note: "Whether AI checks the evidence before it answers.",
    when: "Oct 2026",
    href: "https://lumis.qadimlabs.com/blog/did-it-look-or-did-it-guess",
  },
];
