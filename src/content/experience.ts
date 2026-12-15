import type { Experience } from "./types";

/** Strongest recent roles expand; older roles compress progressively. */
export const experience: Experience[] = [
  {
    slug: "deepfield",
    organisation: "Deepfield",
    orgUrl: "https://deepfield.africa/",
    logo: "/experience/logos/deepfield.svg",
    roles: [{ title: "Founder", period: "Nov 2026 — Present" }],
    location: "Accra, Ghana",
    period: "Nov 2026 — Present",
    summary:
      "A data company digitising Africa's data into one platform for science and sovereign AI: gathered with consent, documented, and kept on the continent.",
    bullets: [
      "First project: a live digital twin of river turbidity on the Pra, Birim and Ankobra rivers in Ghana, which are affected by illegal mining, built on open satellite, rainfall and weather data.",
      "Building the Deepfield data platform, where datasets are collected, checked, documented and shared.",
    ],
    stack: ["Python", "Sentinel-2", "Prefect", "MLflow", "PostgreSQL", "Parquet"],
    weight: 1,
  },
  {
    slug: "noeud",
    organisation: "Noeud",
    orgUrl: "https://www.getnoeud.com/",
    logo: "/experience/logos/noeud.png",
    roles: [
      { title: "Founding Machine Learning Engineer (R&D)", period: "Jan 2026 — Present" },
    ],
    location: "Accra, Ghana · Part-time remote",
    period: "Jan 2026 — Present",
    summary:
      "Building the machine learning and AI infrastructure behind Noeud's currency-risk product, which shows businesses how exchange-rate movements could change what they owe on future payments.",
    bullets: [
      "Built a probabilistic forecasting service for the cedi against USD, EUR and GBP, with uncertainty ranges, calibration monitoring and a bounded LLM review of bank rates and news, checked against fixed model baselines.",
      "Lead research, experiments and pilot deployments, with MLflow experiment tracking and FastAPI services for backtesting and evaluation.",
    ],
    stack: ["Python", "AWS", "MLflow", "Prefect", "FastAPI", "Supabase", "PostgreSQL", "Docker"],
    weight: 1,
    relatedProjects: ["noeud-fx-intelligence"],
  },
  {
    slug: "lumis",
    organisation: "Lumis",
    orgUrl: "https://lumis.qadimlabs.com/",
    roles: [{ title: "Independent Research", period: "2026 — Present" }],
    location: "Accra, Ghana · Remote",
    period: "2026 — Present",
    summary:
      "Open research on making AI diagnosis of system failures trustworthy: an LLM proposes possible causes, and the system tests each one against evidence before it concludes.",
    bullets: [
      "Open-source Lumis SDK, evaluated on the GridCast test system: the right cause in 25 of 28 runs, against 15 of 28 for single-pass diagnosis.",
      "Published system studies with every result, misses included.",
    ],
    stack: ["Python", "Kubernetes", "Prometheus", "Loki", "Tempo", "Prefect", "PostgreSQL"],
    weight: 1,
    relatedProjects: ["lumis-sdk"],
  },
  {
    slug: "enbw",
    organisation: "EnBW Energie Baden-Württemberg AG",
    orgUrl: "https://www.enbw.com/company/",
    logo: "/experience/logos/enbw-mark.svg",
    relationship: "via Ishango.ai, London, UK",
    roles: [
      { title: "MLOps Engineer", period: "Mar 2026 — Nov 2026" },
      { title: "Data Platform Engineer", period: "Jan 2026 — Mar 2026" },
    ],
    location: "Karlsruhe, Germany · Remote",
    period: "Jan 2026 — Nov 2026",
    summary:
      "Sat between data scientists and production: moved completed ML work into operable systems, and kept them running.",
    bullets: [
      "Ran production ML and data workflows across multiple teams: deployment, observability and incident investigation.",
      "Contributed to an internal Python framework that standardises how engineers define and operate data jobs.",
    ],
    stack: [
      "Python",
      "AWS",
      "Terraform",
      "Prefect",
      "Datadog",
      "MLflow",
      "Azure DevOps",
      "Kafka",
      "Snowflake",
      "Iceberg",
    ],
    weight: 1,
    relatedProjects: ["enbw-data-platform-mlops"],
  },
  {
    slug: "minohealth",
    organisation: "MinoHealth AI Labs",
    orgUrl: "https://minohealth.ai/",
    logo: "/experience/logos/minohealth.png",
    roles: [{ title: "Machine Learning Engineer", period: "Oct 2024 — Dec 2025" }],
    location: "Accra, Ghana",
    period: "Oct 2024 — Dec 2025",
    summary:
      "Architected autonomous, tool-using research systems and the distributed infrastructure they run on.",
    bullets: [
      "Moremi Bio — a computational-biology research agent behind four co-authored publications, and its public Co-Researcher.",
      "The backend under it: 20+ tools and 150+ scientific analyses behind FastAPI, with distributed execution on Celery.",
    ],
    stack: ["Python", "Docker", "FastAPI", "Celery", "RabbitMQ", "Redis", "MongoDB", "React"],
    weight: 2,
    relatedProjects: ["moremi-intelligent-systems", "moremi-deep-research", "moremi-co-researcher"],
  },
  {
    slug: "karaagro",
    organisation: "KaraAgro AI",
    orgUrl: "https://karaagro.com/",
    logo: "/experience/logos/karaagro.png",
    roles: [
      { title: "AI/ML Engineer & Drone Piloting/Mapping Engineer", period: "Jan 2025 — Oct 2025" },
    ],
    location: "Ghana · Contract",
    period: "Jan 2025 — Oct 2025",
    summary:
      "Computer vision for crop stress detection, and the drone capture pipelines that fed it.",
    bullets: [
      "YOLO-based detection in real agricultural settings, with the drone capture and annotation pipelines behind it.",
      "Trained the farmers and extension officers who had to act on the output.",
    ],
    stack: ["Python", "PyTorch", "OpenCV", "Drone mapping"],
    weight: 2,
    relatedProjects: ["karaagro-cadi"],
  },
  {
    slug: "global-code",
    organisation: "Global Code",
    orgUrl: "https://globalcode.org.uk/",
    logo: "/experience/logos/global-code.png",
    roles: [{ title: "Instructor", period: "Aug 2025 — Sep 2025" }],
    location: "University of Cape Coast, Ghana",
    period: "2025",
    summary:
      "Introduced undergraduate students to Python, AI and IoT/Raspberry Pi, and supported their capstone projects.",
    bullets: [],
    stack: ["Python", "Raspberry Pi", "IoT"],
    weight: 3,
  },
];

export const education = {
  institution: "University of Cape Coast",
  institutionUrl: "https://ucc.edu.gh/",
  logo: "/experience/logos/ucc.png",
  location: "Cape Coast, Ghana",
  degree: "B.Ed. Computer Science",
  period: "2020 — 2024",
  result: "Second Class Honours (Upper Division) · CGPA 3.2/4.0",
  coursework:
    "Operating Systems · Data Structures · Database Management · Computer Architecture · Programming & Problem Analysis (Java) · Vector Algebra & Differential Equations · Artificial Intelligence",
};
