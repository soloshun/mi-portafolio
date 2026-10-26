import type { Certification } from "./types";

/**
 * Verified credentials only. Nothing planned, in progress, or attempted
 * appears here — a certification is added the day it is issued, not before.
 */
export const certifications: Certification[] = [
  {
    name: "Databricks Certified Data Engineer Professional",
    issuer: "Databricks",
    issued: "May 2026",
    expires: "May 2028",
    verified: true,
    credentialUrl:
      "https://credentials.databricks.com/cfb933ea-691c-41ef-bc2f-196cf568008a",
    credentialId: "183882941",
    image: "/certifications/databricks-data-engineer-professional.png",
    note: "Advanced data engineering on the Databricks platform.",
  },
  {
    name: "Databricks Certified Machine Learning Professional",
    issuer: "Databricks",
    issued: "Sep 2026",
    expires: "Sep 2028",
    verified: true,
    credentialUrl:
      "https://credentials.databricks.com/2d46eea5-86bb-4f6a-b7e5-c2ebed3cfe00",
    credentialId: "195313020",
    image: "/certifications/databricks-machine-learning-professional.png",
    note: "Production ML on Databricks: model development, MLOps and deployment.",
  },
];
