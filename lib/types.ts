export interface MemberLinks {
  website?: string;
  scholar?: string;
  twitter?: string;
  linkedin?: string;
}

export interface Member {
  id: string;
  name: string;
  role: "boss" | "postdoc" | "phd" | "ms" | "bs" | "visiting" | "alum";
  title: string;
  department?: string;
  university?: string;
  bio: string;
  email: string;
  photo: string;
  links: MemberLinks;
  interests: string[];
}

export interface PublicationLinks {
  pdf?: string;
  arxiv?: string;
  code?: string;
  website?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  abstract: string;
  links: PublicationLinks;
  tags: string[];
}
