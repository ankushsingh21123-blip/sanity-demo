"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Site header. Hidden on /studio so Sanity Studio gets the full viewport.
export default function SiteHeader() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="text-lg font-bold text-teal-800">
          Riverside Family Clinic
          <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
            DEMO
          </span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-zinc-700">
          <Link href="/doctors" className="hover:text-teal-700">
            Doctors
          </Link>
          <Link href="/services" className="hover:text-teal-700">
            Services
          </Link>
          <Link href="/blog" className="hover:text-teal-700">
            Health blog
          </Link>
          <Link href="/studio" className="hover:text-teal-700">
            Studio
          </Link>
        </nav>
      </div>
    </header>
  );
}
