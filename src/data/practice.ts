/**
 * Alle Praxisdaten an EINER Stelle.
 *
 * Warum? Name, Telefon oder Öffnungszeiten tauchen auf mehreren Seiten auf
 * (Header, Footer, Kontakt). Liegen sie hier, ändert man sie einmal und
 * TypeScript meldet sofort, wenn irgendwo ein Feld fehlt oder falsch ist.
 *
 * Hinweis: Die Praxis ist komplett fiktiv. Namen, Adresse und Telefonnummer
 * sind erfunden (example.com ist eine reservierte Beispiel-Domain).
 */

export interface OpeningHours {
  /** Anzeigename, z. B. "Mo – Do" */
  readonly days: string;
  /** Uhrzeiten als Text, z. B. "08:00 – 18:00"; null = geschlossen */
  readonly hours: string | null;
}

export interface Service {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
}

export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly focus: string;
  /** Initialen für den Platzhalter-Avatar, bis eigene Illustrationen da sind */
  readonly initials: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const practice = {
  name: 'Zahnärzte am Lindenplatz',
  shortName: 'Lindenplatz',
  tagline: 'Ruhige Zahnmedizin, klar erklärt.',
  description:
    'Moderne Zahnmedizin in entspannter Atmosphäre: Vorsorge, Zahnerhalt, Ästhetik und Implantate. Wir nehmen uns Zeit und erklären jeden Schritt.',
  address: {
    street: 'Lindenplatz 7',
    zip: '12345',
    city: 'Musterstadt',
  },
  phone: {
    display: '01234 56 78 90',
    href: 'tel:+491234567890',
  },
  email: 'praxis@example.com',
} as const;

export const navigation: readonly NavItem[] = [
  { label: 'Leistungen', href: '/#leistungen' },
  { label: 'Team', href: '/#team' },
  { label: 'Sprechzeiten', href: '/#sprechzeiten' },
  { label: 'Kontakt', href: '/#kontakt' },
];

export const openingHours: readonly OpeningHours[] = [
  { days: 'Montag – Donnerstag', hours: '08:00 – 18:00' },
  { days: 'Freitag', hours: '08:00 – 14:00' },
  { days: 'Samstag & Sonntag', hours: null },
];

export const services: readonly Service[] = [
  {
    slug: 'prophylaxe',
    title: 'Prophylaxe',
    summary: 'Professionelle Zahnreinigung und Vorsorge, damit Probleme gar nicht erst entstehen.',
  },
  {
    slug: 'zahnerhalt',
    title: 'Zahnerhalt',
    summary: 'Schonende Füllungen und Wurzelbehandlungen, um natürliche Zähne lange zu bewahren.',
  },
  {
    slug: 'aesthetik',
    title: 'Ästhetik',
    summary: 'Bleaching, Veneers und unsichtbare Korrekturen für ein Lächeln, das zu Ihnen passt.',
  },
  {
    slug: 'implantate',
    title: 'Implantate',
    summary: 'Fester Zahnersatz, der sich anfühlt wie eigene Zähne. Ausführlich geplant und erklärt.',
  },
  {
    slug: 'kinder',
    title: 'Kinderzahnmedizin',
    summary: 'Spielerisch an den Zahnarztbesuch gewöhnen, mit viel Geduld und ohne Druck.',
  },
  {
    slug: 'angstpatienten',
    title: 'Sanft bei Angst',
    summary: 'Mehr Zeit, klare Absprachen und auf Wunsch Behandlung unter Sedierung.',
  },
];

export const team: readonly TeamMember[] = [
  {
    name: 'Dr. Johanna Brandt',
    role: 'Zahnärztin, Praxisinhaberin',
    focus: 'Prophylaxe und ästhetische Zahnmedizin',
    initials: 'JB',
  },
  {
    name: 'Dr. Emil Kaya',
    role: 'Zahnarzt',
    focus: 'Implantologie und Zahnersatz',
    initials: 'EK',
  },
  {
    name: 'Lena Hoffmann',
    role: 'Praxismanagement',
    focus: 'Termine, Abrechnung und Ihre Fragen',
    initials: 'LH',
  },
];
