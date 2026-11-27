import PageWrapper from "@/app/components/PageWrapper";
import SectionHeader from "@/app/components/SectionHeader";
import Button from "@/app/components/Button";
import { STATS, PARTNERS } from "@/app/data/about";

// Widok strony O nas (View w MVC) — dane w /data/about.ts
export default function ONas() {
  return (
    <PageWrapper>
      <SectionHeader
        badge="👥 Nasz zespół"
        title="O nas"
        subtitle="Jesteśmy zespołem pasjonatów technologii, którzy tworzą nowoczesne aplikacje webowe. Nasza misja to dostarczanie wysokiej jakości oprogramowania, które realnie wspiera rozwój biznesu."
      />

      {/* Historia */}
      <div className="rounded-2xl p-8 flex flex-col gap-4 bg-[var(--card-bg)] border border-[var(--border)]">
        <h2 className="text-2xl font-semibold text-[var(--foreground)]">
          Nasza historia
        </h2>
        <p className="text-base leading-7 text-[var(--foreground)]/70">
          Założyliśmy firmę w 2020 roku. Od tamtej pory zrealizowaliśmy ponad{" "}
          <span className="font-semibold text-[var(--accent)]">50 projektów</span>{" "}
          dla klientów z całej Polski i Europy. Specjalizujemy się w React,
          Next.js oraz technologiach chmurowych.
        </p>
      </div>

      {/* Statystyki */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {STATS.map(({ number, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 p-6 rounded-2xl text-center bg-[var(--card-bg)] border border-[var(--border)]"
          >
            <span className="text-4xl font-bold text-[var(--accent)]">{number}</span>
            <span className="text-sm text-[var(--foreground)]/65">{label}</span>
          </div>
        ))}
      </div>

      {/* Partnerzy */}
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-[var(--foreground)]">
          Nasi partnerzy
        </h2>
        <div className="flex flex-wrap gap-3">
          {PARTNERS.map((name) => (
            <span
              key={name}
              className="px-4 py-2 rounded-full text-sm font-medium bg-[var(--accent-light)] text-[var(--accent)] border border-[var(--accent)]"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex gap-4">
        <Button href="/kontakt">Skontaktuj się →</Button>
        <Button href="/" variant="secondary">← Strona główna</Button>
      </div>
    </PageWrapper>
  );
}
