"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/app/data/navigation";

// Navbar korzysta ze scentralizowanych danych (DRY) i ma jedną odpowiedzialność (SRP)
export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-md bg-[var(--background)]/85 border-b border-[var(--border)]">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-8 py-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-[var(--accent)]"
        >
          ⬡ NextApp
        </Link>

        <ul className="flex items-center gap-1 text-sm font-medium">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`px-4 py-2 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--foreground)]/65 hover:bg-[var(--accent-light)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
