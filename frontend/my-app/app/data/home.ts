import type { FeatureCard } from "@/app/types";

// Dane strony głównej (Model oddzielony od Widoku)
export const FEATURE_CARDS: FeatureCard[] = [
  {
    icon: "⚡",
    title: "Błyskawicznie szybka",
    desc: "Zoptymalizowane renderowanie po stronie serwera i statyczne generowanie stron.",
  },
  {
    icon: "🎨",
    title: "Nowoczesny design",
    desc: "Responsywny interfejs zbudowany z Tailwind CSS i przemyślaną typografią.",
  },
  {
    icon: "🔒",
    title: "Bezpieczna",
    desc: "Najlepsze praktyki bezpieczeństwa wbudowane od podstaw aplikacji.",
  },
];

export const EXTERNAL_LINKS = [
  { label: "📖 Dokumentacja", href: "https://nextjs.org/docs" },
  { label: "🚀 Wdróż teraz", href: "https://vercel.com/new" },
  { label: "🎁 Szablony", href: "https://vercel.com/templates" },
] as const;
