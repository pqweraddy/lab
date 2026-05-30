import PublicationItem from "@/components/PublicationItem";
import publications from "@/data/publications.json";
import { Publication } from "@/lib/types";

export default function PublicationsPage() {
  const pubs = publications as Publication[];
  const years = [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900">Publications</h1>
        <p className="mt-3 text-slate-500 text-lg">
          {pubs.length} papers across machine learning, NLP, robotics, and more.
        </p>
      </div>

      <div className="space-y-12">
        {years.map((year) => (
          <section key={year}>
            <h2 className="text-xl font-bold text-slate-800 mb-5 flex items-center gap-3">
              {year}
              <span className="text-sm font-normal text-slate-400">
                ({pubs.filter((p) => p.year === year).length} paper
                {pubs.filter((p) => p.year === year).length !== 1 ? "s" : ""})
              </span>
            </h2>
            <div className="flex flex-col gap-4">
              {pubs
                .filter((p) => p.year === year)
                .map((pub) => (
                  <PublicationItem key={pub.id} pub={pub} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
