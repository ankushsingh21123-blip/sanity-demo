import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";
import { configuredProject } from "./lib/studio-mode";

// Studio is only mounted for a configured project. Keep the config valid for tooling.
const projectId = configuredProject(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) || "your-project-id";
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
