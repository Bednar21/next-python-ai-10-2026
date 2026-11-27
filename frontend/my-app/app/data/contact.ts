import type { ContactItem } from "@/app/types";

// Dane strony kontakt (Model)
export const CONTACT_ITEMS: ContactItem[] = [
  {
    icon: "📧",
    label: "E-mail",
    value: "kontakt@example.pl",
    href: "mailto:kontakt@example.pl",
  },
  {
    icon: "📞",
    label: "Telefon",
    value: "+48 123 456 789",
    href: "tel:+48123456789",
  },
  {
    icon: "📍",
    label: "Adres",
    value: "ul. Przykładowa 1, 00-001 Warszawa",
  },
  {
    icon: "🕐",
    label: "Godziny pracy",
    value: "Pon.–Pt.: 9:00 – 17:00",
  },
];
