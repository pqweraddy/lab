import NewsCard from "@/components/NewsCard";
import { getAllPostsMeta } from "@/lib/posts";

export default function NewsPage() {
  const posts = getAllPostsMeta();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900">News</h1>
        <p className="mt-3 text-slate-500 text-lg">
          Updates from the Horizon Research Lab — paper acceptances, new members, and events.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((post) => (
          <NewsCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
