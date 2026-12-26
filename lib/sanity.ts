import { createClient } from "next-sanity";
import { parse, evaluateSync, toJS } from "groq-js";
import { seedDocuments } from "./seed-data";
import { configuredProject } from "./studio-mode";

// Connection comes from env vars (see .env.example).
// NEXT_PUBLIC_SANITY_PROJECT_ID = the free-tier project id from sanity.io/manage
// NEXT_PUBLIC_SANITY_DATASET   = dataset name, default "production"
export const projectId = configuredProject(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// True only when a real project id is configured. The placeholder value
// "your-project-id" (and an empty value) both mean "not configured".
export const isSanityConfigured = Boolean(projectId);

export const dataSource: "sanity" | "seed" = isSanityConfigured
  ? "sanity"
  : "seed";

export const client = createClient({
  // "placeholder" is a syntactically valid project id so the client can be
  // constructed before a real project exists; it is never queried because
  // fetchSanity() takes the seed path when Sanity is not configured.
  projectId: isSanityConfigured ? projectId : "placeholder",
  dataset,
  apiVersion: "2025-11-01",
  useCdn: true,
});

/**
 * Run a GROQ query. Against a configured Sanity project this hits the
 * Sanity API. Without a project it evaluates the exact same GROQ string
 * locally (groq-js) against the bundled seed documents, so the site works
 * end-to-end before any Sanity account exists.
 */
export async function fetchSanity<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  if (isSanityConfigured) {
    return client.fetch<T>(query, params);
  }
  const tree = parse(query);
  const value = evaluateSync(tree, { dataset: seedDocuments, params });
  return toJS(value) as T;
}
