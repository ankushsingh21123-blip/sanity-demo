import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Riverside Family Clinic — Demo",
  description:
    "Demo clinic website: doctor directory, services and health blog, all content managed in Sanity CMS. Demo content, not a real clinic.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900">
        {/* SiteHeader uses usePathname(), which needs Suspense to prerender. */}
        <Suspense fallback={null}>
          <SiteHeader />
        </Suspense>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-zinc-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-zinc-500">
            <p>
              Riverside Family Clinic is a fictional demo clinic. All doctors,
              services and articles are demo content for showing a Sanity CMS
              integration — not real people, not medical advice.
            </p>
            <p className="mt-1">
              Built with Next.js App Router + Sanity CMS. Content managed in{" "}
              <Link href="/studio" className="font-medium text-teal-700">
                Sanity Studio
              </Link>
              .
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
