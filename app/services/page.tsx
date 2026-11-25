import { Suspense } from "react";
import { connection } from "next/server";
import { fetchSanity } from "@/lib/sanity";
import { servicesQuery } from "@/lib/queries";
import type { Service } from "@/lib/types";
import DataSourceBanner from "@/components/DataSourceBanner";

// Data lives behind Suspense — see the note in app/page.tsx.
async function ServicesList() {
  await connection();
  const services = await fetchSanity<Service[]>(servicesQuery);

  return (
    <>
      <p className="mt-2 text-zinc-600">
        {services.length} services. Listed from Sanity CMS via GROQ, ordered
        by title.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {services.map((service) => (
          <div
            key={service._id}
            className="rounded-lg border border-zinc-200 bg-white p-5"
          >
            <p className="text-lg font-semibold">{service.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              {service.description}
            </p>
            <p className="mt-3 text-sm font-medium text-teal-700">
              From ₹{service.price}
              {service.durationMinutes ? ` · ${service.durationMinutes} min` : ""}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <DataSourceBanner />
      <h1 className="mt-6 text-3xl font-bold">Services</h1>
      <Suspense fallback={<p className="mt-6 text-zinc-500">Loading…</p>}>
        <ServicesList />
      </Suspense>
    </div>
  );
}
