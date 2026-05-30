import Link from "next/link";
import { PostMeta } from "@/lib/posts";

export default function NewsCard({ post }: { post: PostMeta }) {
  const formatted = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <Link href={`/news/${post.slug}`} className="group block">
      <article className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-shadow h-full">
        <time className="text-xs text-slate-400 font-medium uppercase tracking-wide">{formatted}</time>
        <h3 className="mt-2 font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-slate-500 line-clamp-3">{post.excerpt}</p>
        <span className="inline-block mt-3 text-xs text-indigo-600 font-medium group-hover:underline">
          Read more →
        </span>
      </article>
    </Link>
  );
}
