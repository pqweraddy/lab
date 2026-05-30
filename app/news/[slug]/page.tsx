import { getAllPostSlugs, getPost } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let post;
  try {
    post = await getPost(slug);
  } catch {
    notFound();
  }

  const formatted = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <Link href="/news" className="text-sm text-indigo-600 hover:underline font-medium">
        ← Back to News
      </Link>

      <article className="mt-8">
        <header className="mb-8">
          <time className="text-sm text-slate-400 font-medium uppercase tracking-wide">{formatted}</time>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 leading-tight">{post.title}</h1>
          {post.author && (
            <p className="mt-3 text-slate-500 text-sm">By {post.author}</p>
          )}
        </header>

        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>
    </div>
  );
}
