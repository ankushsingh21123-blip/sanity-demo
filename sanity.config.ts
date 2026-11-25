import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";

// Sanity project connection comes from env vars (see .env.example).
// Until NEXT_PUBLIC_SANITY_PROJECT_ID is set to a real free-tier project,
// the site runs on the bundled demo seed data (lib/seed-data.ts) and the
// Studio route shows Sanity's own "project not found" screen.
// Creating a project is free and needs no card — see README.md.
const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "your-project-id";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "sanity-demo",
  title: "Riverside Family Clinic — Demo",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
});
