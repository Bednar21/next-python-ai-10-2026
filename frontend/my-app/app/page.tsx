import Button from "@/app/components/Button";
import { FEATURE_CARDS, EXTERNAL_LINKS } from "@/app/data/home";

// Widok strony głównej (View w MVC) — dane w /data/home.ts
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans min-h-screen bg-[var(--background)]">
      <main className="flex flex-1 w-full max-w-5xl flex-col items-center justify-center py-24 px-8 gap-16 text-center">

        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-[var(--accent-light)] text-[var(--accent)] border border-[var(--accent)]">
          ✨ Nowoczesna aplikacja Next.js
        </span>

        {/* Hero */}
        <div className="flex flex-col items-center gap-6 max-w-2xl">
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight tracking-tight text-[var(--foreground)]">
            Witaj w{" "}
            <span className="text-[var(--accent)]">NextApp</span>
          </h1>
          <p className="text-xl leading-8 max-w-lg text-[var(--foreground)]/65">
            Nowoczesna platforma zbudowana na React i Next.js. Szybka,
            skalowalna i gotowa do wdrożenia.
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Button href="/o-nas">Poznaj nas →</Button>
          <Button href="/kontakt" variant="secondary">Skontaktuj się</Button>
        </div>

        {/* Karty funkcjonalności */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full mt-8">
          {FEATURE_CARDS.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl transition-all duration-200 hover:scale-105 hover:shadow-lg text-center bg-[var(--card-bg)] border border-[var(--border)]"
            >
              <span className="text-3xl" role="img" aria-label={title}>{icon}</span>
              <h3 className="text-base font-semibold text-[var(--foreground)]">{title}</h3>
              <p className="text-sm leading-6 text-[var(--foreground)]/60">{desc}</p>
            </div>
          ))}
        </div>

        {/* Linki zewnętrzne */}
        <div className="flex flex-wrap gap-4 justify-center text-sm font-medium">
          {EXTERNAL_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[var(--accent)]/80 transition-opacity hover:opacity-100"
            >
              {label}
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
