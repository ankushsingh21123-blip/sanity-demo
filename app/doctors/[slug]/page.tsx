import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fetchSanity } from "@/lib/sanity";
import { doctorBySlugQuery, doctorSlugsQuery } from "@/lib/queries";
import type { Doctor } from "@/lib/types";

export async function generateStaticParams() {
  const slugs = await fetchSanity<{ slug: string }[]>(doctorSlugsQuery);
  return slugs.map((s) => ({ slug: s.slug }));
}

// Data lives behind Suspense — see the note in app/page.tsx.
async function DoctorDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connection();
  const doctor = await fetchSanity<Doctor | null>(doctorBySlugQuery, {
    slug,
  });
  if (!doctor) notFound();

  return (
    <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-8">
      <p className="text-sm font-medium text-teal-700">{doctor.role}</p>
      <h1 className="mt-1 text-3xl font-bold">{doctor.name}</h1>
      <p className="mt-1 text-zinc-500">
        {doctor.qualification}
        {doctor.speciality ? ` · ${doctor.speciality}` : ""}
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-zinc-500">Experience</dt>
          <dd className="font-semibold">{doctor.experienceYears} years</dd>
        </div>
        <div>
          <dt className="text-zinc-500">Consultation fee</dt>
          <dd className="font-semibold">₹{doctor.consultationFee}</dd>
        </div>
      </dl>
      {doctor.bio ? (
        <p className="mt-6 leading-relaxed text-zinc-700">{doctor.bio}</p>
      ) : null}
      <p className="mt-6 rounded-md bg-amber-50 px-4 py-2 text-sm text-amber-800">
        Demo profile — this doctor is fictional. No appointments are taken on
        this demo site.
      </p>
    </div>
  );
}

export default function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/doctors" className="text-sm font-medium text-teal-700">
        ← All doctors
      </Link>
      <Suspense fallback={<p className="mt-6 text-zinc-500">Loading…</p>}>
        <DoctorDetail params={params} />
      </Suspense>
    </div>
  );
}
