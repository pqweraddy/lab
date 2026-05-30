import Image from "next/image";
import { Member } from "@/lib/types";

const iconMap = {
  website: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
    </svg>
  ),
  scholar: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
    </svg>
  ),
  twitter: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2c-1.11 0-2 .89-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 3a2 2 0 110 4 2 2 0 010-4z" />
    </svg>
  ),
  instagram: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25
  4.25 0 0016.25 3h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm4.75-.75a1.25 1.25 0 112.5 0 1.25 1.25 0 01-2.5 0z" />
    </svg>
  ),
};

export default function MemberCard({ member }: { member: Member }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 flex gap-4 hover:shadow-md transition-shadow">
      <div className="shrink-0">
        <div className="w-25 h-25 rounded-full bg-gradient-to-br from-indigo-200 to-indigo-400 flex items-center justify-center text-white text-xl font-bold overflow-hidden">
          {member.photo && member.photo !== "/images/members/placeholder.png" ? (
            <Image src={member.photo} alt={member.name} width={200} height={200} className="rounded-full object-cover" />
          ) : (
            member.name.charAt(0)
          )}
        </div>
      </div>

      <div className="min-w-0">
        <p className= "font-semibold text-slate-900 leading-tight ">
          {member.name}</p>
        <p className="text-sm text-indigo-600 font-medium">{member.title}</p>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{member.bio}</p>

        {member.interests.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {member.interests.map((interest) => (
              <span key={interest} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full">
                {interest}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 mt-3">
          {member.email && (
            <a href={`mailto:${member.email}`} className="text-slate-400 hover:text-indigo-600 transition-colors" aria-label="Email">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          )}
          {(Object.keys(member.links) as Array<keyof typeof member.links>).map((key) =>
            member.links[key] ? (
              <a
                key={key}
                href={member.links[key]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-indigo-600 transition-colors"
                aria-label={key}
              >
                {iconMap[key]}
              </a>
            ) : null
          )}
        </div>
      </div>
    </div>
  );
}
