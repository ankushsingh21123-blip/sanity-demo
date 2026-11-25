// Seed a real Sanity dataset with the demo documents from lib/seed-data.ts.
// Run with: npm run seed
// Requires:
//   NEXT_PUBLIC_SANITY_PROJECT_ID  (free-tier project id)
//   NEXT_PUBLIC_SANITY_DATASET     (default: production)
//   SANITY_WRITE_TOKEN             (Sanity Manage -> API -> Tokens, Editor role)
// The token is read from the environment only. It is never written to a file
// and never committed. Create it, run the seed, and you can revoke it after.
import { createClient } from "@sanity/client";
import { seedDocuments } from "../lib/seed-data.ts";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;

if (!projectId || projectId === "your-project-id") {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID. Create a free project at https://www.sanity.io/manage and set it in .env.local (see .env.example).",
  );
  process.exit(1);
}
if (!token) {
  console.error(
    "Missing SANITY_WRITE_TOKEN. Create an Editor token at https://www.sanity.io/manage (API -> Tokens) and export it for this one command only.",
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-11-01", useCdn: false });

const tx = client.transaction();
for (const doc of seedDocuments) {
  tx.createOrReplace(doc);
}
const result = await tx.commit();
console.log(`Seeded ${result.results.length} documents into dataset "${dataset}" of project "${projectId}".`);
console.log("Open /studio to edit them, and the site will serve them instead of the local seed data.");
