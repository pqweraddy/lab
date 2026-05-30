import MemberCard from "@/components/MemberCard";
import members from "@/data/members.json";
import { Member } from "@/lib/types";

const ROLE_ORDER = ["boss", "postdoc", "phd", "ms", "bs", "visiting", "alum"] as const;

const ROLE_LABELS: Record<string, string> = {
  boss: "Lab Director",
  postdoc: "Postdoctoral Researchers",
  phd: "PhD Students",
  ms: "Master's Students",
  bs: "Undergraduate Students",
  visiting: "Visiting Researchers",
  alum: "Alumni",
};

export default function MembersPage() {
  const grouped = ROLE_ORDER.reduce<Record<string, Member[]>>((acc, role) => {
    const group = (members as Member[]).filter((m) => m.role === role);
    if (group.length > 0) acc[role] = group;
    return acc;
  }, {});

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900">Our Team</h1>
        <p className="mt-3 text-slate-500 text-lg max-w-2xl">
          A diverse group of researchers united by curiosity and a commitment to building better AI.
        </p>
      </div>

      <div className="space-y-14">
        {Object.entries(grouped).map(([role, group]) => (
          <section key={role}>
            <h2 className="text-lg font-semibold text-slate-700 mb-5 border-b border-slate-200 pb-2">
              {ROLE_LABELS[role] ?? role}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {group.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
