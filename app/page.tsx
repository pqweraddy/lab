import Link from "next/link";
import NewsCard from "@/components/NewsCard";
import PublicationItem from "@/components/PublicationItem";
import { getAllPostsMeta } from "@/lib/posts";
import publications from "@/data/publications.json";
import { Publication } from "@/lib/types";

const researchAreas = [
  {
    icon: "🤖",
    title: "Machine Learning Systems",
    description: "Designing efficient, scalable ML pipelines and model compression techniques for real-world deployment.",
  },
  {
    icon: "⚖️",
    title: "Fairness & Robustness",
    description: "Building AI systems that are equitable across demographic groups and robust to distribution shifts.",
  },
  {
    icon: "💬",
    title: "Natural Language Processing",
    description: "Advancing language model alignment, dialogue systems, and low-resource NLP methodologies.",
  },
  {
    icon: "🔬",
    title: "Causal & Scientific ML",
    description: "Applying causal inference and graph neural networks to accelerate scientific discovery.",
  },
];

export default function Home() {
  const latestPosts = getAllPostsMeta().slice(0, 3);
  const recentPubs = (publications as Publication[]).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-900 via-indigo-800 to-violet-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 50%, white 1px, transparent 1px), radial-gradient(circle at 75% 50%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-28 md:py-36">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6 backdrop-blur">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            State University · Department of Computer Science
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight max-w-3xl">
            NTU<br />Trustworthy AI Lab
          </h1>
          <p className="mt-6 text-lg md:text-xl text-indigo-200 max-w-2xl leading-relaxed">
            We advance machine learning research at the intersection of efficiency, fairness, and human-AI
            collaboration — building systems that are capable, equitable, and trustworthy.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              href="/publications"
              className="bg-white text-indigo-800 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors"
            >
              View Publications
            </Link>
            <Link
              href="/members"
              className="border border-white/40 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors backdrop-blur"
            >
              Meet the Team
            </Link>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Research Areas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {researchAreas.map((area) => (
            <div
              key={area.title}
              className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl">{area.icon}</span>
              <h3 className="font-semibold text-slate-900 mt-3 mb-2">{area.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent News */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Latest News</h2>
            <Link href="/news" className="text-sm text-indigo-600 hover:underline font-medium">
              All news →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {latestPosts.map((post) => (
              <NewsCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent Publications */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Recent Publications</h2>
          <Link href="/publications" className="text-sm text-indigo-600 hover:underline font-medium">
            All publications →
          </Link>
        </div>
        <div className="flex flex-col gap-4">
          {recentPubs.map((pub) => (
            <PublicationItem key={pub.id} pub={pub} />
          ))}
        </div>
      </section>
    </>
  );
}
