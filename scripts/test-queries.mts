// Query tests — run with: npm test
// Evaluates the real GROQ queries from lib/queries.ts against the seed
// documents in lib/seed-data.ts using groq-js, and asserts the results.
// This proves the queries themselves return the seeded content, exactly as
// they will against a real Sanity dataset once one is connected.
// No network, no Sanity account, no secrets needed.
import { parse, evaluateSync, toJS } from "groq-js";
import {
  doctorsQuery,
  doctorBySlugQuery,
  doctorSlugsQuery,
  servicesQuery,
  postsQuery,
  postBySlugQuery,
  postSlugsQuery,
} from "../lib/queries.ts";
import { seedDocuments } from "../lib/seed-data.ts";
import { configuredProject, demoCollections } from "../lib/studio-mode.ts";
import { formatDate } from "../lib/format-date.ts";

type Check = { name: string; run: () => Promise<void> | void };

const checks: Check[] = [];
function check(name: string, run: () => Promise<void> | void) {
  checks.push({ name, run });
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

async function runQuery<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T> {
  const tree = parse(query);
  return toJS(evaluateSync(tree, { dataset: seedDocuments, params })) as T;
}

interface DoctorRow {
  _id: string;
  name: string;
  slug: string;
  role: string;
  consultationFee: number;
}
interface ServiceRow {
  _id: string;
  title: string;
  slug: string;
  price: number;
}
interface PostRow {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  body?: unknown[];
}

check("doctors query returns all 4 seeded doctors, ordered by name", async () => {
  const doctors = await runQuery<DoctorRow[]>(doctorsQuery);
  assert(doctors.length === 4, `expected 4 doctors, got ${doctors.length}`);
  const names = doctors.map((d) => d.name);
  assert(
    JSON.stringify(names) ===
      JSON.stringify([
        "Dr. Ananya Rao",
        "Dr. Arjun Nair",
        "Dr. Sara Thomas",
        "Dr. Vikram Mehta",
      ]),
    `unexpected order/names: ${names.join(", ")}`,
  );
  for (const d of doctors) {
    assert(typeof d.slug === "string" && d.slug.length > 0, `doctor ${d.name} has no slug`);
    assert(typeof d.consultationFee === "number", `doctor ${d.name} has no fee`);
  }
});

check("doctor by slug returns the right doctor", async () => {
  const doctor = await runQuery<DoctorRow>(doctorBySlugQuery, {
    slug: "sara-thomas",
  });
  assert(doctor?.name === "Dr. Sara Thomas", `got ${doctor?.name}`);
  assert(doctor?.role === "Dermatologist", `got role ${doctor?.role}`);
});

check("doctor by unknown slug returns null", async () => {
  const doctor = await runQuery<DoctorRow | null>(doctorBySlugQuery, {
    slug: "no-such-doctor",
  });
  assert(doctor === null, `expected null, got ${JSON.stringify(doctor)}`);
});

check("doctor slugs query returns 4 slugs for generateStaticParams", async () => {
  const slugs = await runQuery<{ slug: string }[]>(doctorSlugsQuery);
  assert(slugs.length === 4, `expected 4 slugs, got ${slugs.length}`);
  assert(
    slugs.some((s) => s.slug === "ananya-rao"),
    "missing slug ananya-rao",
  );
});

check("services query returns all 5 seeded services, ordered by title", async () => {
  const services = await runQuery<ServiceRow[]>(servicesQuery);
  assert(services.length === 5, `expected 5 services, got ${services.length}`);
  const titles = services.map((s) => s.title);
  assert(
    JSON.stringify(titles) ===
      JSON.stringify([
        "Full Body Health Checkup",
        "General Consultation",
        "Physiotherapy",
        "Skin & Hair Care",
        "Vaccinations",
      ]),
    `unexpected order/titles: ${titles.join(", ")}`,
  );
  for (const s of services) {
    assert(typeof s.price === "number", `service ${s.title} has no price`);
  }
});

check("posts query returns all 3 seeded posts, newest first", async () => {
  const posts = await runQuery<PostRow[]>(postsQuery);
  assert(posts.length === 3, `expected 3 posts, got ${posts.length}`);
  assert(
    posts[0].slug === "see-a-doctor-sooner",
    `newest post should be see-a-doctor-sooner, got ${posts[0].slug}`,
  );
  assert(
    posts[0].publishedAt > posts[1].publishedAt,
    "posts are not in publishedAt desc order",
  );
});

check("post by slug returns the post with its body blocks", async () => {
  const post = await runQuery<PostRow>(postBySlugQuery, {
    slug: "child-vaccination-schedule",
  });
  assert(post?.title === "Your child's vaccination schedule, explained", `got ${post?.title}`);
  assert(Array.isArray(post?.body), "post body is not an array");
  assert((post.body as unknown[]).length === 4, `expected 4 body blocks, got ${(post.body as unknown[]).length}`);
});

check("post by unknown slug returns null", async () => {
  const post = await runQuery<PostRow | null>(postBySlugQuery, {
    slug: "no-such-post",
  });
  assert(post === null, `expected null, got ${JSON.stringify(post)}`);
});

check("post slugs query returns 3 slugs for generateStaticParams", async () => {
  const slugs = await runQuery<{ slug: string }[]>(postSlugsQuery);
  assert(slugs.length === 3, `expected 3 slugs, got ${slugs.length}`);
});

check("formatDate renders ISO dates deterministically (no new Date())", () => {
  assert(formatDate("2026-11-10T09:00:00Z") === "10 Nov 2026", `got ${formatDate("2026-11-10T09:00:00Z")}`);
  assert(formatDate("2026-01-05T00:00:00Z") === "5 Jan 2026", `got ${formatDate("2026-01-05T00:00:00Z")}`);
  assert(formatDate("not-a-date") === "not-a-date", "bad input should pass through");
});

check("seed documents are valid Sanity-shaped docs", () => {
  for (const doc of seedDocuments) {
    assert(typeof doc._id === "string", "doc missing _id");
    assert(typeof doc._type === "string", `doc ${doc._id} missing _type`);
    assert(
      ["doctor", "service", "post"].includes(doc._type as string),
      `doc ${doc._id} has unexpected _type ${doc._type}`,
    );
  }
  assert(seedDocuments.length === 12, `expected 12 seed docs, got ${seedDocuments.length}`);
});

check("an unset, whitespace or placeholder project keeps the editor offline", () => {
  for (const id of [undefined, "", "  ", "your-project-id", " your-project-id "]) {
    assert(configuredProject(id) === "", "expected the bundled preview");
  }
});

check("a configured project selects the editor", () => {
  assert(configuredProject(" sample123 ") === "sample123", "trim the configured id");
});

check("the preview counts only its matching records and links to public lists", () => {
  const collections = demoCollections(seedDocuments);
  const rows = collections.map(({ href, count }) => [href, count]);
  assert(
    JSON.stringify(rows) === JSON.stringify([["/doctors", 4], ["/services", 5], ["/blog", 3]]),
    "preview routes or totals changed",
  );
  const empty = demoCollections([]);
  assert(empty.every((row) => row.count === 0), "totals must come from the supplied data");
});

// ---- runner ----
let failures = 0;
for (const { name, run } of checks) {
  try {
    await run();
    console.log(`PASS  ${name}`);
  } catch (error) {
    failures += 1;
    console.log(`FAIL  ${name}`);
    console.log(`      ${(error as Error).message}`);
  }
}
console.log(`\n${checks.length - failures}/${checks.length} query tests passed`);
if (failures > 0) process.exit(1);
