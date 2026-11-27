import type { NavLink } from "@/app/types";

// Pojedyncze źródło prawdy dla linków nawigacyjnych (DRY)
export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Strona główna" },
  { href: "/o-nas", label: "O nas" },
  { href: "/kontakt", label: "Kontakt" },
];
