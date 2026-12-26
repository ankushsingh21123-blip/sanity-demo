import Link from "next/link";
import StudioEditor from "@/components/StudioEditor";
import { seedDocuments } from "@/lib/seed-data";
import { configuredProject, demoCollections } from "@/lib/studio-mode";

export default function StudioPage() {
  if (configuredProject(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)) {
    return <StudioEditor />;
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm font-medium text-teal-700">
        ← Back to the clinic
      </Link>
      <p className="mt-10 text-sm font-semibold text-teal-700">READ-ONLY DEMO</p>
      <h1 className="mt-2 text-3xl font-bold">Studio preview</h1>
      <p className="mt-3 text-zinc-600">
        This demo uses fictional records bundled with the site. Choose a
        collection to see how its records appear on the public pages.
      </p>
      <ul className="mt-6 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
        {demoCollections(seedDocuments).map(({ type, href, label, count }) => (
          <li key={type}>
            <Link href={href} className="flex items-center justify-between gap-3 p-5 hover:bg-teal-50">
              <span className="font-semibold">{label}</span>
              <span className="text-sm text-teal-800">
                {count} {count === 1 ? "record" : "records"} →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <details className="mt-8 text-sm text-zinc-600">
        <summary className="cursor-pointer font-semibold text-zinc-900">
          How can I edit these records?
        </summary>
        <p className="mt-3 leading-relaxed">
          To use the editor in your own copy, connect a Sanity project, import
          the sample records and rebuild the site. Then sign in at /studio.
        </p>
        <a className="mt-2 inline-block font-medium text-teal-700 underline"
           href="https://github.com/ankushsingh21123-blip/sanity-demo#run-it-locally">
          Read the setup guide
        </a>
      </details>
    </section>
  );
}
