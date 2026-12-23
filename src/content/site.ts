/** Everything the page says. Change the words here; the page follows. */

export const site = {
  name: "Solomon Eshun",
  url: "https://solomoneshun.vercel.app",
  title: "Solomon Eshun, founder of Deepfield",
  description:
    "Solomon Eshun is the founder of Deepfield, a data and AI infrastructure company in Accra, Ghana. Machine learning engineer. Studies why systems fail.",
  gallery: {
    title: "Galería: Solomon Eshun in photos",
    description:
      "Solomon Eshun's journey in photos, year by year: starting Deepfield, building AI at MinoHealth, flying drones over farms, and teaching across Ghana.",
  },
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
    name: "Databricks Certified Data Engineer Professional",
    href: "https://credentials.databricks.com/cfb933ea-691c-41ef-bc2f-196cf568008a",
  },
  {
    label: "machine learning",
    name: "Databricks Certified Machine Learning Professional",
    href: "https://credentials.databricks.com/2d46eea5-86bb-4f6a-b7e5-c2ebed3cfe00",
  },
];

export const paper = {
  name: "Agentic Self-Healing for Data and AI Pipelines: An Affordable Vendor-Agnostic Architecture using Open-Source Software",
  published: "2026-08-03",
  title: "Agentic self-healing for data and AI pipelines",
  note: "First author. How AI can find, fix and check a broken pipeline safely.",
  when: "2026",
  href: "https://doi.org/10.48550/arXiv.2608.01955",
};

/** Co-authored preprints, all from the same research agent. */
export const coauthored = [
  {
    label: "finding antigens",
    name: "Moremi Bio Agent: Using Neisseria meningitidis Reference Data for the Double-Blinded Validation of a General Purpose Biology-Trained Reasoning Model for Pathogen and Antigen Discovery",
    published: "2025-12-19",
    href: "https://doi.org/10.64898/2025.12.17.694980",
  },
  {
    label: "new antibiotics",
    name: "Moremi Bio Agent: Leveraging Agentic Large Language Model for the Discovery of Broad-Spectrum Antibiotics for Enterobacteriaceae",
    published: "2025-08-24",
    href: "https://www.biorxiv.org/content/10.1101/2025.08.21.671656v1",
  },
  {
    label: "malaria antibodies",
    name: "Moremi Bio Agent: Application of A Foundation Model and End-to-End Automation in the Design and Validation of Monoclonal Antibodies Targeting Plasmodium falciparum Invasion Complex",
    published: "2025-02-14",
    href: "https://www.biorxiv.org/content/10.1101/2025.02.12.637967v1",
  },
  {
    label: "the risk of misuse",
    name: "Can Large Language Models Design Biological Weapons? Evaluating Moremi Bio",
    published: "2025-05-22",
    href: "https://arxiv.org/abs/2505.17154",
  },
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
