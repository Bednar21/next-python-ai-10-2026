// Reużywalny nagłówek sekcji (SRP)
interface SectionHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-start gap-4">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-[var(--accent-light)] text-[var(--accent)] border border-[var(--accent)]">
        {badge}
      </span>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--foreground)]">
        {title}
      </h1>
      <p className="text-xl leading-8 max-w-2xl text-[var(--foreground)] opacity-65">
        {subtitle}
      </p>
    </div>
  );
}
