import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fetchSanity } from "@/lib/sanity";
import { postBySlugQuery, postSlugsQuery } from "@/lib/queries";
import type { Post } from "@/lib/types";
import { formatDate } from "@/lib/format-date";

export async function generateStaticParams() {
  const slugs = await fetchSanity<{ slug: string }[]>(postSlugsQuery);
  return slugs.map((s) => ({ slug: s.slug }));
}

// Minimal portable-text rendering: each block becomes a paragraph.
// (A production site would use @portabletext/react for full fidelity.)
function renderBody(body: Post["body"]) {
  if (!body) return null;
  return body.map((block) => {
    if (block._type !== "block") return null;
    const text = (block.children ?? [])
      .map((child) => child.text)
      .join("");
    return (
      <p key={block._key} className="mt-4 leading-relaxed text-zinc-700">
        {text}
      </p>
    );
  });
}

// Data lives behind Suspense — see the note in app/page.tsx.
async function PostDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connection();
  const post = await fetchSanity<Post | null>(postBySlugQuery, { slug });
  if (!post) notFound();

  return (
    <>
      <h1 className="mt-6 text-3xl font-bold">{post.title}</h1>
      <p className="mt-2 text-sm text-zinc-500">
        {post.author} · {formatDate(post.publishedAt)}
      </p>
      {renderBody(post.body)}
      <p className="mt-8 rounded-md bg-amber-50 px-4 py-2 text-sm text-amber-800">
        Demo article — general health information, not medical advice. Talk to
        a real doctor about your own health.
      </p>
    </>
  );
}

export default function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/blog" className="text-sm font-medium text-teal-700">
        ← All articles
      </Link>
      <Suspense fallback={<p className="mt-6 text-zinc-500">Loading…</p>}>
        <PostDetail params={params} />
      </Suspense>
    </article>
  );
}
