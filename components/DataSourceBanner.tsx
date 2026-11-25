import { dataSource } from "@/lib/sanity";

// Honest banner: tells visitors (and reviewers) where the content comes from.
export default function DataSourceBanner() {
  if (dataSource === "sanity") {
    return (
      <p className="rounded-md bg-teal-50 px-4 py-2 text-sm text-teal-800">
        Live content — served from Sanity CMS.
      </p>
    );
  }
  return (
    <p className="rounded-md bg-amber-50 px-4 py-2 text-sm text-amber-800">
      Demo content — bundled seed data. Connect a free Sanity project (see
      README) to edit this content in Sanity Studio instead.
    </p>
  );
}
