import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { fetchSanity } from "@/lib/sanity";
import { postsQuery } from "@/lib/queries";
import type { Post } from "@/lib/types";
import { formatDate } from "@/lib/format-date";
import DataSourceBanner from "@/components/DataSourceBanner";

// Data lives behind Suspense — see the note in app/page.tsx.
async function PostsList() {
  await connection();
  const posts = await fetchSanity<Post[]>(postsQuery);

  return (
    <>
      <p className="mt-2 text-zinc-600">
        {posts.length} articles. Listed from Sanity CMS via GROQ, newest
        first.
      </p>
      <div className="mt-6 grid gap-4">
        {posts.map((post) => (
          <Link
            key={post._id}
            href={`/blog/${post.slug}`}
            className="rounded-lg border border-zinc-200 bg-white p-5 hover:border-teal-600"
          >
            <p className="text-lg font-semibold">{post.title}</p>
            <p className="mt-1 text-sm text-zinc-600">{post.excerpt}</p>
            <p className="mt-3 text-xs text-zinc-500">
              {post.author} · {formatDate(post.publishedAt)}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <DataSourceBanner />
      <h1 className="mt-6 text-3xl font-bold">Health blog</h1>
      <Suspense fallback={<p className="mt-6 text-zinc-500">Loading…</p>}>
        <PostsList />
      </Suspense>
    </div>
  );
}
