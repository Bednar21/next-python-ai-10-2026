import PageWrapper from "@/app/components/PageWrapper";
import SectionHeader from "@/app/components/SectionHeader";
import Button from "@/app/components/Button";
import { CONTACT_ITEMS } from "@/app/data/contact";

// Widok strony Kontakt (View w MVC) — dane w /data/contact.ts
export default function Kontakt() {
  return (
    <PageWrapper>
      <SectionHeader
        badge="✉️ Napisz do nas"
        title="Kontakt"
        subtitle="Masz pytania lub chcesz nawiązać współpracę? Jesteśmy do Twojej dyspozycji. Skontaktuj się z nami — odpowiemy w ciągu 24 godzin."
      />

      {/* Karty danych kontaktowych */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {CONTACT_ITEMS.map(({ icon, label, value, href }) => (
          <div
            key={label}
            className="flex items-start gap-4 p-6 rounded-2xl transition-all duration-200 hover:scale-[1.02] bg-[var(--card-bg)] border border-[var(--border)]"
          >
            <span className="text-2xl mt-0.5" role="img" aria-label={label}>{icon}</span>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {label}
              </span>
              {href ? (
                <a
                  href={href}
                  className="text-base font-medium hover:underline text-[var(--foreground)]"
                >
                  {value}
                </a>
              ) : (
                <span className="text-base text-[var(--foreground)]/80">{value}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="flex gap-4">
        <Button href="mailto:kontakt@example.pl" external>Napisz do nas →</Button>
        <Button href="/" variant="secondary">← Strona główna</Button>
      </div>
    </PageWrapper>
  );
}
