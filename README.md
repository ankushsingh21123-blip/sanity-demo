# Sanity Demo — Clinic Website (Next.js + Sanity CMS)

A demo doctor-directory / clinic website built with **Next.js App Router +
TypeScript + Tailwind CSS + Sanity CMS**, as a proof project for the Sanity
CMS skill gap in Ankush Singh's freelance queue (four queued Next.js jobs
name Sanity: a hospital website MVP, a site update, a vape site, and a
launch site + CMS).

[Open the clinic demo](https://sanity-demo-ruby.vercel.app/) or [browse the Studio preview](https://sanity-demo-ruby.vercel.app/studio).

## What it is

A fictional clinic website, **"Riverside Family Clinic"**, with:

- **Home page** — hero, doctors preview, services preview, latest blog posts.
- **Doctors** (`/doctors`, `/doctors/[slug]`) — directory + detail pages,
  listed from Sanity via GROQ, ordered by name.
- **Services** (`/services`) — service list from Sanity via GROQ.
- **Health blog** (`/blog`, `/blog/[slug]`) — article index + article pages,
  newest first, with portable-text body rendering.
- **Sanity Studio** (`/studio`) shows a read-only overview of the bundled records by default. Selecting a collection opens its public listing. Once a project is configured, the same route opens the embedded editor.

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
- The Studio preview reads the bundled data locally without contacting Sanity. It shows actual collection counts and has no editing controls. It appears when the project ID is unset, blank or the example value `your-project-id`. A real project is required to edit records.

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

For the read-only demo, leave the Sanity variables unset and follow steps 1, 2 and 4. To use an existing CMS project, include steps 3 and 5. Rebuild after changing public environment variables.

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
npm test         # 14 checks using bundled data
npm run lint     # ESLint
npm run build    # Next.js production build
npm start        # Serve the production build
```

Checks cover the GROQ lists and detail queries, unknown slugs, deterministic date formatting, seed records, editor selection and collection counts. No CMS account is needed for these checks.

To verify the default flow in a browser, visit `/studio`. Check for four doctors, five services and three articles. Follow each collection link and return through the Studio navigation. Verify that the setup instructions expand with Enter. A configured project's authentication, content editing and publishing require separate checks against that project.

## Repo

https://github.com/ankushsingh21123-blip/sanity-demo

## Why this exists

Four queued freelance leads ask for Sanity CMS with Next.js. This repo is
the working proof: real Sanity schemas, real GROQ queries, a real Studio,
and a deploy-ready Next.js site — so the next proposal can link a live
demo instead of claiming the skill without evidence.
