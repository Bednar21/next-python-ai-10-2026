// Wspólne typy aplikacji

export interface NavLink {
  href: string;
  label: string;
}

export interface FeatureCard {
  icon: string;
  title: string;
  desc: string;
}

export interface ContactItem {
  icon: string;
  label: string;
  value: string;
  href?: string;
}

export interface StatItem {
  number: string;
  label: string;
}
