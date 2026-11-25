import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { fetchSanity } from "@/lib/sanity";
import {
  doctorsQuery,
  servicesQuery,
  postsQuery,
} from "@/lib/queries";
import type { Doctor, Service, Post } from "@/lib/types";
import { formatDate } from "@/lib/format-date";
import DataSourceBanner from "@/components/DataSourceBanner";

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

// Data lives behind Suspense: the Sanity client and the local GROQ
// evaluator both call `new Date()` internally, which Next.js forbids during
// static prerendering. `await connection()` makes this subtree render at
// request time, and the static shell (hero) still prerenders. As a bonus,
// Sanity edits show up without a rebuild.
async function HomeContent() {
  await connection();
  const [doctors, services, posts] = await Promise.all([
    fetchSanity<Doctor[]>(doctorsQuery),
    fetchSanity<Service[]>(servicesQuery),
    fetchSanity<Post[]>(postsQuery),
  ]);

  return (
    <>
      <section className="mt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold">Our doctors</h2>
          <Link href="/doctors" className="text-sm font-medium text-teal-700">
            All doctors →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {doctors.slice(0, 4).map((doctor) => (
            <Link
              key={doctor._id}
              href={`/doctors/${doctor.slug}`}
              className="rounded-lg border border-zinc-200 bg-white p-5 hover:border-teal-600"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-lg font-bold text-teal-800">
                  {initials(doctor.name)}
                </span>
                <div>
                  <p className="font-semibold">{doctor.name}</p>
                  <p className="text-sm text-zinc-500">
                    {doctor.role} · {doctor.experienceYears} yrs experience
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-zinc-600">
                Consultation ₹{doctor.consultationFee}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold">Services</h2>
          <Link href="/services" className="text-sm font-medium text-teal-700">
            All services →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <div
              key={service._id}
              className="rounded-lg border border-zinc-200 bg-white p-5"
            >
              <p className="font-semibold">{service.title}</p>
              <p className="mt-2 line-clamp-3 text-sm text-zinc-600">
                {service.description}
              </p>
              <p className="mt-3 text-sm font-medium text-teal-700">
                From ₹{service.price} · {service.durationMinutes} min
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-baseline justify-between">
          <h2 className="text-2xl font-bold">From the health blog</h2>
          <Link href="/blog" className="text-sm font-medium text-teal-700">
            All articles →
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug}`}
              className="rounded-lg border border-zinc-200 bg-white p-5 hover:border-teal-600"
            >
              <p className="font-semibold">{post.title}</p>
              <p className="mt-2 line-clamp-3 text-sm text-zinc-600">
                {post.excerpt}
              </p>
              <p className="mt-3 text-xs text-zinc-500">
                {post.author} · {formatDate(post.publishedAt)}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <DataSourceBanner />

      <section className="mt-6 rounded-xl bg-teal-800 px-8 py-12 text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Family healthcare, without the waiting-room dread.
        </h1>
        <p className="mt-3 max-w-2xl text-teal-100">
          General medicine, paediatrics, dermatology and orthopaedics under
          one roof. Every doctor, service and article on this site is content
          managed in Sanity CMS — edit it in the Studio and the site updates.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/doctors"
            className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-teal-800"
          >
            Meet the doctors
          </Link>
          <Link
            href="/services"
            className="rounded-md border border-teal-200 px-4 py-2 text-sm font-semibold text-white"
          >
            See services
          </Link>
        </div>
      </section>

      <Suspense fallback={<p className="mt-10 text-zinc-500">Loading…</p>}>
        <HomeContent />
      </Suspense>
    </div>
  );
}
