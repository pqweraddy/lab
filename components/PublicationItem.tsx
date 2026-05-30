"use client";

import { useState } from "react";
import { Publication } from "@/lib/types";

export default function PublicationItem({ pub }: { pub: Publication }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-slate-900 leading-snug">{pub.title}</h3>
          <p className="text-sm text-slate-500 mt-1">{pub.authors.join(", ")}</p>
          <p className="text-sm font-medium text-indigo-600 mt-1">{pub.venue}</p>
        </div>
        <span className="text-xs bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full font-medium shrink-0">
          {pub.year}
        </span>
      </div>

      {expanded && (
        <p className="text-sm text-slate-600 mt-3 leading-relaxed border-t border-slate-100 pt-3">
          {pub.abstract}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2 mt-3">
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-slate-500 hover:text-indigo-600 transition-colors underline underline-offset-2"
        >
          {expanded ? "Hide abstract" : "Show abstract"}
        </button>

        <span className="text-slate-200">|</span>

        {pub.links.pdf && (
          <a href={pub.links.pdf} target="_blank" rel="noopener noreferrer"
            className="text-xs bg-indigo-600 text-white px-3 py-1 rounded-full hover:bg-indigo-700 transition-colors font-medium">
            PDF
          </a>
        )}
        {pub.links.arxiv && (
          <a href={pub.links.arxiv} target="_blank" rel="noopener noreferrer"
            className="text-xs bg-slate-700 text-white px-3 py-1 rounded-full hover:bg-slate-800 transition-colors font-medium">
            arXiv
          </a>
        )}
        {pub.links.code && (
          <a href={pub.links.code} target="_blank" rel="noopener noreferrer"
            className="text-xs border border-slate-300 text-slate-600 px-3 py-1 rounded-full hover:border-indigo-500 hover:text-indigo-600 transition-colors font-medium">
            Code
          </a>
        )}

        <div className="flex-1" />
        <div className="flex flex-wrap gap-1">
          {pub.tags.map((tag) => (
            <span key={tag} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
