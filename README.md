# Sanity Demo — Clinic Website (Next.js + Sanity CMS)

A demo doctor-directory / clinic website built with **Next.js App Router +
TypeScript + Tailwind CSS + Sanity CMS**, as a proof project for the Sanity
CMS skill gap in Ankush Singh's freelance queue (four queued Next.js jobs
name Sanity: a hospital website MVP, a site update, a vape site, and a
launch site + CMS).

Live demo: **not deployed yet** — see [Deploy to Vercel](#deploy-to-vercel)
for the exact steps (free tier, no card).

## What it is

A fictional clinic website, **"Riverside Family Clinic"**, with:

- **Home page** — hero, doctors preview, services preview, latest blog posts.
- **Doctors** (`/doctors`, `/doctors/[slug]`) — directory + detail pages,
  listed from Sanity via GROQ, ordered by name.
- **Services** (`/services`) — service list from Sanity via GROQ.
- **Health blog** (`/blog`, `/blog/[slug]`) — article index + article pages,
  newest first, with portable-text body rendering.
- **Sanity Studio** (`/studio`) — the full Sanity Studio, embedded in the
  Next.js app, for editing doctors, services and posts.

Sanity schemas (`sanity/schemaTypes/`):

| Type      | Fields |
|-----------|--------|
| `doctor`  | name, slug, role, speciality, qualification, experienceYears, consultationFee, photo (image), bio |
| `service` | title, slug, description, durationMinutes, price |
| `post`    | title, slug, excerpt, publishedAt, author, body (portable text) |

## What is demo / seeded content

- **The clinic is fictional.** "Riverside Family Clinic", its doctors,
  services, prices and articles are invented demo content — not real people,
  not a real clinic, not client work. There are no testimonials, no traffic
  claims, no reviews.
- **Until a Sanity project is connected, the site runs on bundled seed
  data** (`lib/seed-data.ts`: 4 doctors, 5 services, 3 posts). The pages
  show a banner saying so. The seed documents are shaped exactly like
  Sanity documents, and the same GROQ queries run against them locally
  (via `groq-js`) and against a real dataset (via the Sanity client).
- **Sanity Studio needs a real project.** The Studio route is wired and
  builds cleanly, but it shows Sanity's own "project not found" screen
  until `NEXT_PUBLIC_SANITY_PROJECT_ID` points at a real free-tier
  project. Creating one takes ~5 minutes and needs no card — see below.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

With no env vars set, the site works fully on seed data. To connect Sanity:

1. Create a **free** project at https://www.sanity.io/manage (no card —
   the free tier never asks for one; if any page asks for payment details,
   stop and do not enter them).
2. Copy `.env.example` to `.env.local` and set
   `NEXT_PUBLIC_SANITY_PROJECT_ID` to the project id. `NEXT_PUBLIC_SANITY_DATASET`
   defaults to `production`.
3. Restart `npm run dev`. The banner changes to "Live content — served from
   Sanity CMS".
4. Load the demo documents into Sanity (one-off):
   - Create an **Editor** token at https://www.sanity.io/manage → API → Tokens.
   - Run: `SANITY_WRITE_TOKEN=<token> npm run seed`
   - The token is read from the environment only. Revoke it afterwards if
     you like. Never commit it.
5. Open http://localhost:3000/studio to edit content. (First visit asks you
   to log in with the Sanity account that owns the project.)

## Deploy to Vercel

Free tier, no card. Do **not** deploy from this repo until the project id is
set — otherwise the live site serves seed data (which is fine for a demo,
but the Studio won't load).

1. Push this repo to GitHub (already done — see below), then in Vercel:
   **Add New → Project → Import** `sanity-demo`.
2. Framework preset: **Next.js**. Build command and output settings stay
   default (`npm run build`).
3. Environment variables (Production):
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your free-tier project id
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
4. **Deploy.** No other variables are needed. There is no server-side
   secret in this project.
5. After deploy, allow the domain in Sanity: Manage → API → CORS origins →
   add `https://<your-app>.vercel.app` (allow credentials not required for
   the public client; Studio login uses Sanity's own auth).

That is the whole deploy. The Studio is served from the same deployment at
`/studio` — no separate `sanity deploy` step is needed.

## Tests

```bash
npm test         # 10 GROQ query tests — evaluates the real queries in
                 # lib/queries.ts against the seed documents with groq-js
npm run build    # Next.js production build (must pass)
npm run lint     # ESLint
```

What was tested (25 Nov 2026, this machine):

- `npm test`: **11/11 passed** — doctors (4, name order), doctor by slug
  (found + unknown → null), doctor slugs (4, for `generateStaticParams`),
  services (5, title order), posts (3, newest first), post by slug
  (with its 4 body blocks), post by unknown slug (→ null), post slugs (3),
  date formatting (deterministic, no `new Date()`), seed-document shape
  (12 docs).
- `npm run build`: **passed** — see the build log for the route list. All
  pages render. Content pages are dynamic (rendered per request via
  `await connection()`), because the Sanity client and the local GROQ
  evaluator both call `new Date()` internally, which Next.js forbids
  during static prerendering — and dynamic rendering also means Sanity
  edits show up without a rebuild. `generateStaticParams` still
  enumerates the 4 doctor slugs and 3 blog slugs.
- Live HTTP smoke test: **passed 25 Nov 2026** against `next start`
  (production build, port 3210): `/`, `/doctors`, `/services`, `/blog`,
  `/doctors/ananya-rao`, `/blog/see-a-doctor-sooner`, `/studio` all
  returned **200**. Verified in the HTML: all 4 doctors on `/doctors`,
  all 5 services on `/services`, all 3 posts on `/blog`, the "Demo content
  — bundled seed data" banner on `/`, doctor detail (role +
  qualification) and a post body paragraph on the detail pages. `/studio`
  returns 200 (Studio shell; shows Sanity's "project not found" screen
  until a real project id is set — expected).
- `npm run lint`: **clean** (0 errors, 0 warnings).

## What is NOT verified yet

- A live Sanity project + dataset (needs a Sanity account — a sign-in step
  only Ankush can do; no account exists yet).
- The Studio editing flow end-to-end (same gate).
- The Vercel deployment itself (deploy-ready, not deployed — by design).

## Repo

https://github.com/ankushsingh21123-blip/sanity-demo

## Why this exists

Four queued freelance leads ask for Sanity CMS with Next.js. This repo is
the working proof: real Sanity schemas, real GROQ queries, a real Studio,
and a deploy-ready Next.js site — so the next proposal can link a live
demo instead of claiming the skill without evidence.
