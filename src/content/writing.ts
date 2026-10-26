import type { ProjectLink, WritingItem } from "./types";

/** Kept small and real. An empty shelf beats a padded one. Newest first. */
export const writing: WritingItem[] = [
  {
    title:
      "Building Lumis Data & ML v0.0.1: what over a hundred AI incident investigations taught us",
    date: "17 Oct 2026",
    year: 2026,
    summary:
      "117 investigations of injected failures, four AI models, three days — the results, the wrong answers, the bugs that were ours, and the limits of what it shows.",
    tags: ["System study", "Agentic systems", "Evaluation"],
    url: "https://lumis.qadimlabs.com/blog/building-lumis-data-ml-v0-0-1",
    source: "Lumis",
  },
  {
    title: "Lumis Data & ML v0.0.1: what it is and what it does",
    date: "17 Oct 2026",
    year: 2026,
    summary:
      "The first version, part by part: what it does today, what it deliberately doesn't do, and what comes next.",
    tags: ["Field notes", "Product"],
    url: "https://lumis.qadimlabs.com/blog/lumis-data-ml-v0-0-1",
    source: "Lumis",
  },
  {
    title: "Did it look, or did it guess?",
    date: "5 Oct 2026",
    year: 2026,
    summary:
      "A realistic forecasting estate, broken fifteen ways, and six investigators — from a bare language model to the full Lumis loop — asked to find each cause.",
    tags: ["System study", "LLMs", "Incident diagnosis"],
    url: "https://lumis.qadimlabs.com/blog/did-it-look-or-did-it-guess",
    source: "Lumis",
  },
  {
    title: "If LLMs can't jump, give them somewhere to land",
    date: "5 Oct 2026",
    year: 2026,
    summary:
      "On why production incidents need the creative jump language models struggle with — and why the answer is a model of the system, evidence for every claim, and people in control.",
    tags: ["Essay", "Reasoning", "Agentic systems"],
    url: "https://lumis.qadimlabs.com/blog/if-llms-cant-jump-give-them-somewhere-to-land",
    source: "Lumis",
  },
  {
    title: "Self-healing pipelines have an architecture problem, not an AI problem",
    date: "2 Oct 2026",
    year: 2026,
    summary:
      "Every ingredient for a self-healing data and AI pipeline already exists. What's missing is a trustworthy way to put them together.",
    tags: ["Research", "Reliability"],
    url: "https://lumis.qadimlabs.com/blog/agentic-self-healing-reference-architecture",
    source: "Lumis",
  },
  {
    title:
      "Can AI Find Winning Patterns in the Gold Market? A Deep Dive into Session Dynamics",
    date: "2025",
    year: 2025,
    summary:
      "Benchmarking XGBoost, LSTM and Transformer architectures against XAU/USD session structure — what held up, and what was just a flattering backtest.",
    tags: ["Quantitative ML", "Time-series", "Benchmarking"],
    url: "https://medium.com/@soloshun/can-ai-find-winning-patterns-in-the-gold-market-a-deep-dive-into-session-dynamics-1c600336128d",
    source: "Medium",
  },
];

/**
 * Where the writing lives. Individual posts above are the ones worth naming;
 * these are the full shelves. Add a publication here once a post of yours is
 * live on it — not before.
 */
export const publicationIndexes = [
  {
    name: "Lumis Perspectives",
    href: "https://lumis.qadimlabs.com/blog",
    handle: "lumis.qadimlabs.com/blog",
    note: "Research, system studies and field notes, written while building Lumis.",
  },
  {
    name: "Medium",
    href: "https://medium.com/@soloshun",
    handle: "@soloshun",
    note: "Earlier notes, the LLM-from-scratch series, and the occasional benchmark.",
  },
  {
    name: "Noeud Insights",
    href: "https://www.getnoeud.com/insights",
    handle: "getnoeud.com/insights",
    note: "Notes on currency risk and forecasting, written while building Noeud's FX intelligence.",
  },
];

/** Third-party write-ups about systems I built. Not my byline — labelled as such. */
export const coverage: (ProjectLink & { org: string; note: string })[] = [
  {
    label: "Moremi Bio Agent v2: blind AI antigen discovery",
    href: "https://minohealth.ai/blog/moremi-bio-agent-v2-worlds-first-blind-ai-antigen-discovery",
    kind: "article",
    org: "MinoHealth AI Labs",
    note: "On the double-blinded validation of the agent.",
  },
  {
    label: "Moremi AI goes agentic",
    href: "https://www.minohealth.ai/blog/moremi-ai-goes-agentic",
    kind: "article",
    org: "MinoHealth AI Labs",
    note: "The shift from assistant to tool-using autonomous system.",
  },
  {
    label: "Moremi Co-Researcher: an agentic life-science assistant",
    href: "https://www.minohealth.ai/blog/moremi-co-researcher-an-agentic-life-science-assistant",
    kind: "article",
    org: "MinoHealth AI Labs",
    note: "The public deployment of the research agent.",
  },
  {
    label: "Moremi Bio Agent autonomously designs antibodies for malaria",
    href: "https://www.minohealth.ai/blog/moremi-bio-agent-autonomously-designs-and-validates-novel-antibodies-for-malaria",
    kind: "article",
    org: "MinoHealth AI Labs",
    note: "End-to-end automation of design and validation.",
  },
];
