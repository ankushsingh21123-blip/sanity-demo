// Demo seed data — fictional content for the demo clinic "Riverside Family
// Clinic". These are NOT real people, NOT a real clinic, and NOT client work.
// The documents below are shaped exactly like Sanity documents so the same
// GROQ queries in lib/queries.ts run against them (locally, via groq-js)
// and against a real Sanity dataset (via the Sanity client) unchanged.
// To load them into a real Sanity project, run: npm run seed
// (needs SANITY_WRITE_TOKEN — see README.md).

function block(key: string, text: string) {
  return {
    _type: "block" as const,
    _key: key,
    style: "normal",
    children: [{ _type: "span" as const, _key: `${key}-span`, text }],
  };
}

export const seedDocuments: Array<{
  _id: string;
  _type: string;
  [key: string]: unknown;
}> = [
  // ---- Doctors ----
  {
    _id: "doctor-ananya-rao",
    _type: "doctor",
    name: "Dr. Ananya Rao",
    slug: { _type: "slug", current: "ananya-rao" },
    role: "General Physician",
    speciality: "General Medicine",
    qualification: "MBBS, MD (General Medicine)",
    experienceYears: 12,
    consultationFee: 600,
    bio: "Dr. Ananya Rao leads general medicine at the demo clinic. Her practice focuses on preventive care, diabetes and thyroid management, and helping patients understand their own health reports.",
  },
  {
    _id: "doctor-arjun-nair",
    _type: "doctor",
    name: "Dr. Arjun Nair",
    slug: { _type: "slug", current: "arjun-nair" },
    role: "Orthopaedic Surgeon",
    speciality: "Sports injuries & joint care",
    qualification: "MBBS, MS (Orthopaedics)",
    experienceYears: 15,
    consultationFee: 900,
    bio: "Dr. Arjun Nair handles fractures, sports injuries and joint pain. His demo profile covers knee and shoulder care, post-injury rehabilitation plans, and when surgery is — and isn't — the right call.",
  },
  {
    _id: "doctor-sara-thomas",
    _type: "doctor",
    name: "Dr. Sara Thomas",
    slug: { _type: "slug", current: "sara-thomas" },
    role: "Dermatologist",
    speciality: "Skin & hair care",
    qualification: "MBBS, MD (Dermatology)",
    experienceYears: 8,
    consultationFee: 800,
    bio: "Dr. Sara Thomas covers acne, eczema, hair loss and sun protection. Her demo profile focuses on simple, evidence-based skin routines rather than expensive product stacks.",
  },
  {
    _id: "doctor-vikram-mehta",
    _type: "doctor",
    name: "Dr. Vikram Mehta",
    slug: { _type: "slug", current: "vikram-mehta" },
    role: "Paediatrician",
    speciality: "Child health & vaccinations",
    qualification: "MBBS, MD (Paediatrics)",
    experienceYears: 9,
    consultationFee: 700,
    bio: "Dr. Vikram Mehta looks after newborns through teenagers: growth tracking, vaccinations, nutrition, and the questions every new parent asks at 2am.",
  },

  // ---- Services ----
  {
    _id: "service-general-consultation",
    _type: "service",
    title: "General Consultation",
    slug: { _type: "slug", current: "general-consultation" },
    description:
      "A 30-minute consultation for everyday health concerns — fever, stomach upsets, headaches, fatigue — with a clear plan and a written prescription you can actually read.",
    durationMinutes: 30,
    price: 600,
  },
  {
    _id: "service-vaccinations",
    _type: "service",
    title: "Vaccinations",
    slug: { _type: "slug", current: "vaccinations" },
    description:
      "Childhood immunisation as per the national schedule, plus adult vaccines (flu, typhoid, hepatitis) with a digital record you keep after the visit.",
    durationMinutes: 20,
    price: 500,
  },
  {
    _id: "service-health-checkup",
    _type: "service",
    title: "Full Body Health Checkup",
    slug: { _type: "slug", current: "full-body-health-checkup" },
    description:
      "A 40-test preventive package — blood sugar, lipids, liver and kidney function, thyroid, vitamin D and B12 — with a doctor reviewing the report with you the same day.",
    durationMinutes: 60,
    price: 2499,
  },
  {
    _id: "service-skin-hair",
    _type: "service",
    title: "Skin & Hair Care",
    slug: { _type: "slug", current: "skin-hair-care" },
    description:
      "Consultations for acne, pigmentation, eczema and hair loss, with treatment plans that start with the basics before any procedure is suggested.",
    durationMinutes: 30,
    price: 800,
  },
  {
    _id: "service-physiotherapy",
    _type: "service",
    title: "Physiotherapy",
    slug: { _type: "slug", current: "physiotherapy" },
    description:
      "One-to-one physiotherapy for back and neck pain, post-injury recovery and sports rehab, with a home-exercise plan after every session.",
    durationMinutes: 45,
    price: 700,
  },

  // ---- Blog posts ----
  {
    _id: "post-see-a-doctor-sooner",
    _type: "post",
    title: "5 signs you should see a doctor sooner, not later",
    slug: { _type: "slug", current: "see-a-doctor-sooner" },
    excerpt:
      "Most serious problems start as small, ignorable symptoms. Here are five that deserve a visit this week, not next month.",
    publishedAt: "2026-11-10T09:00:00Z",
    author: "Dr. Ananya Rao",
    body: [
      block("b1", "A fever that keeps coming back for more than three days is not 'just viral' anymore — it deserves a checkup and basic blood tests."),
      block("b2", "Unexplained weight loss of more than 5% of your body weight in a few months should always be investigated, even if you feel fine otherwise."),
      block("b3", "Chest discomfort during exertion, even mild, is a red flag. Do not wait for it to become pain at rest."),
      block("b4", "A mole that changes shape, colour or size, or a sore that does not heal in three weeks, should be shown to a dermatologist."),
      block("b5", "If a symptom is changing how you sleep, work or eat, that alone is a good enough reason to book an appointment."),
    ],
  },
  {
    _id: "post-vaccination-schedule",
    _type: "post",
    title: "Your child's vaccination schedule, explained",
    slug: { _type: "slug", current: "child-vaccination-schedule" },
    excerpt:
      "Birth, 6 weeks, 10 weeks, 14 weeks… the first-year schedule looks like alphabet soup. This is what each visit actually covers.",
    publishedAt: "2026-11-03T09:00:00Z",
    author: "Dr. Vikram Mehta",
    body: [
      block("b1", "The first-year schedule front-loads protection because babies lose maternal antibodies in the first months of life. That is why visits cluster at 6, 10 and 14 weeks."),
      block("b2", "Mild fever or fussiness for a day after a vaccine is normal and a sign the immune system is responding. A fever above 102°F or lasting more than 48 hours deserves a call to your paediatrician."),
      block("b3", "Keep the vaccination card safe — schools and travel will ask for it for years. Take a photo of it after every visit as a backup."),
      block("b4", "Missed a dose? Do not restart the whole schedule. Your paediatrician will slot the missed dose into the next visit as a catch-up."),
    ],
  },
  {
    _id: "post-monsoon-health",
    _type: "post",
    title: "Monsoon health: 4 simple precautions",
    slug: { _type: "slug", current: "monsoon-health-precautions" },
    excerpt:
      "Every monsoon brings the same four problems. All four are preventable with habits that cost nothing.",
    publishedAt: "2026-10-24T09:00:00Z",
    author: "Dr. Ananya Rao",
    body: [
      block("b1", "Drink only boiled or filtered water during the monsoon. Most seasonal stomach infections come from water, not food."),
      block("b2", "Empty standing water around your home weekly — flower pots, trays, open containers. Mosquitoes breed in a bottle cap of water."),
      block("b3", "Wash hands before eating, every time. Street food is fine when it is cooked fresh and served hot; avoid pre-cut fruit and chutneys sitting out."),
      block("b4", "Dry your feet and change out of damp clothes. Fungal skin infections thrive in the humidity and are far easier to prevent than to treat."),
    ],
  },
];
