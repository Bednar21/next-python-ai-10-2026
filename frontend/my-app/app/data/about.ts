import type { StatItem } from "@/app/types";

// Dane strony O nas (Model)
export const STATS: StatItem[] = [
  { number: "50+", label: "Zrealizowanych projektów" },
  { number: "12", label: "Doświadczonych specjalistów" },
  { number: "3", label: "Partnerów technologicznych" },
];

export const PARTNERS = ["Google Cloud ☁️", "Vercel ▲", "AWS 🔶"] as const;
