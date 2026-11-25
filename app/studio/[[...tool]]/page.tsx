"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";

// Sanity Studio, served at /studio.
// Works once NEXT_PUBLIC_SANITY_PROJECT_ID points at a real free-tier
// project (see README). Until then Sanity shows its own "project not found"
// screen — the rest of the site keeps working on seed data.
export default function StudioPage() {
  return <NextStudio config={config} />;
}
