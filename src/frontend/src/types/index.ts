export interface ContactInput {
  name: string;
  brandCompany: string;
  phone: string;
  email: string;
  message: string;
}

export interface ContactMessage {
  id: bigint;
  name: string;
  brandCompany: string;
  phone: string;
  email: string;
  message: string;
  timestamp: bigint;
}

export interface SquadPlayer {
  id: string;
  name: string;
  no: string;
  tagline: string;
  imageUrl?: string;
}

export interface SponsorCard {
  id: string;
  name: string;
  tier: "title" | "co" | "associate" | "digital";
  logoUrl?: string;
}

export interface HighlightCard {
  id: string;
  title: string;
  description: string;
  thumbnailUrl?: string;
  videoUrl?: string;
}

export type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "scale"
  | "fade";
