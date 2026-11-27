import Link from "next/link";

// Reużywalny przycisk CTA (SRP)
interface ButtonProps {
  href: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  external?: boolean;
}

export default function Button({
  href,
  variant = "primary",
  children,
  external = false,
}: ButtonProps) {
  const baseClass =
    "flex h-12 items-center justify-center rounded-full px-8 text-base font-semibold transition-all duration-200 hover:scale-105";

  const variantClass =
    variant === "primary"
      ? "bg-[var(--accent)] text-white shadow-md hover:shadow-lg"
      : "border border-[var(--border)] bg-[var(--card-bg)] text-[var(--foreground)]";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} ${variantClass}`}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClass} ${variantClass}`}>
      {children}
    </Link>
  );
}
