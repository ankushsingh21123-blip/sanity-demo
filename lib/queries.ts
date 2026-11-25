// GROQ queries used by every page of this demo.
// They are plain strings (not the `groq` template tag) so the same queries
// can be evaluated in tests with groq-js against the seed data in
// lib/seed-data.ts, and run unchanged against a real Sanity dataset via
// the client in lib/sanity.ts.

export const doctorsQuery = `*[_type == "doctor"] | order(name asc) {
  _id,
  name,
  role,
  speciality,
  qualification,
  experienceYears,
  consultationFee,
  "slug": slug.current,
  bio
}`;

export const doctorBySlugQuery = `*[_type == "doctor" && slug.current == $slug][0] {
  _id,
  name,
  role,
  speciality,
  qualification,
  experienceYears,
  consultationFee,
  "slug": slug.current,
  bio
}`;

export const doctorSlugsQuery = `*[_type == "doctor"] { "slug": slug.current }`;

export const servicesQuery = `*[_type == "service"] | order(title asc) {
  _id,
  title,
  description,
  durationMinutes,
  price,
  "slug": slug.current
}`;

export const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  excerpt,
  publishedAt,
  author,
  "slug": slug.current
}`;

export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  excerpt,
  publishedAt,
  author,
  "slug": slug.current,
  body
}`;

export const postSlugsQuery = `*[_type == "post"] { "slug": slug.current }`;
