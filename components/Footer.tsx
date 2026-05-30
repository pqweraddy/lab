import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="text-white font-semibold text-lg mb-2">Trustworthy AI Lab</p>
          <p className="text-sm leading-relaxed">
            Department of Computer Science & Information Engineering<br />
            National Taiwan University
          </p>
        </div>

        <div>
          <p className="text-white font-semibold mb-3">Links</p>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/members", label: "Members" },
              { href: "/publications", label: "Publications" },
              { href: "/news", label: "News" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white font-semibold mb-3">Contact</p>
          <p className="text-sm">
            <a href="mailto:achen@stateuniversity.edu" className="hover:text-white transition-colors">
              achen@stateuniversity.edu
            </a>
          </p>
          <p className="text-sm mt-2">
            Room 420, CS Building<br />
            State University, Somewhereville
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800 text-center py-4 text-xs">
        © {new Date().getFullYear()} NTU Trustworthy AI Lab. All rights reserved.
      </div>
    </footer>
  );
}
