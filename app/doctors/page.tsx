import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { fetchSanity } from "@/lib/sanity";
import { doctorsQuery } from "@/lib/queries";
import type { Doctor } from "@/lib/types";
import DataSourceBanner from "@/components/DataSourceBanner";

function initials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

// Data lives behind Suspense — see the note in app/page.tsx.
async function DoctorsList() {
  await connection();
  const doctors = await fetchSanity<Doctor[]>(doctorsQuery);

  return (
    <>
      <p className="mt-2 text-zinc-600">
        {doctors.length} doctors. Listed from Sanity CMS via GROQ, ordered by
        name.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {doctors.map((doctor) => (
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
                  {doctor.role}
                  {doctor.speciality ? ` · ${doctor.speciality}` : ""}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-zinc-600">
              {doctor.qualification} · {doctor.experienceYears} yrs experience
            </p>
            <p className="mt-1 text-sm font-medium text-teal-700">
              Consultation ₹{doctor.consultationFee}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default function DoctorsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <DataSourceBanner />
      <h1 className="mt-6 text-3xl font-bold">Our doctors</h1>
      <Suspense fallback={<p className="mt-6 text-zinc-500">Loading…</p>}>
        <DoctorsList />
      </Suspense>
    </div>
  );
}
