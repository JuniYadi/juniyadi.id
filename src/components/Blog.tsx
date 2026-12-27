import React from "react";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { formatDateTime } from "@/lib/date";
import { OperatorEnum } from "fusionable/FusionCollection";

export default function Blog() {
  // getAllPosts applies its limit before the filter, so slice after filtering drafts.
  const posts = getAllPosts(0, {
    key: "draft",
    operator: OperatorEnum.EQUALS,
    value: false,
  }).slice(0, 3);

  return (
    <>
      <ul className="space-y-5">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/blog/${post.fields.slug}`}
              className="font-semibold underline-offset-4 hover:underline"
            >
              {post.fields.title}
            </Link>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              {post.fields.date && formatDateTime(post.fields.date)}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <Link href="/blog" className="underline underline-offset-4">
          All posts
        </Link>
      </p>
    </>
  );
}
