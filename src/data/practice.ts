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

/** Inhalt einer eigenen Leistungsseite (Landingpage) unter /leistungen/<slug> */
export interface ServiceLanding {
  /** Text für Google-Suchergebnis und Seitenanfang (ca. 150 Zeichen) */
  readonly description: string;
  readonly headline: string;
  readonly intro: string;
  readonly benefits: readonly string[];
  readonly steps: readonly { readonly title: string; readonly text: string }[];
  readonly faq: readonly FaqItem[];
}

export interface Service {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  /** Nur Leistungen mit landing bekommen eine eigene Seite */
  readonly landing?: ServiceLanding;
}

export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly focus: string;
  /** Initialen für den Platzhalter-Avatar, bis eigene Illustrationen da sind */
  readonly initials: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const practice = {
  name: 'Zahnärzte am Lindenplatz',
  shortName: 'Lindenplatz',
  /** Slogan; das Wort in emphasis wird kursiv hervorgehoben */
  tagline: { text: 'Ein Lächeln, das bleibt.', emphasis: 'bleibt' },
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
  { label: 'Erster Besuch', href: '/#erster-besuch' },
  { label: 'Team', href: '/#team' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Kontakt', href: '/#kontakt' },
];

export const openingHours: readonly OpeningHours[] = [
  { days: 'Mo – Do', hours: '08:00 – 18:00' },
  { days: 'Freitag', hours: '08:00 – 14:00' },
  { days: 'Sa & So', hours: null },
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
    landing: {
      description:
        'Implantate am Lindenplatz: fester Zahnersatz, digital geplant, Kosten vorher schriftlich. Ablauf, Dauer und häufige Fragen auf einen Blick.',
      headline: 'Feste Zähne, die sich wie Ihre eigenen anfühlen.',
      intro:
        'Ein Implantat ersetzt die Zahnwurzel und trägt eine Krone, eine Brücke oder eine Prothese. Sie können wieder kraftvoll zubeißen und unbeschwert lachen.',
      benefits: [
        'Hält fest wie ein eigener Zahn, nichts wackelt oder drückt.',
        'Nachbarzähne bleiben unberührt, anders als bei einer klassischen Brücke.',
        'Der Kieferknochen wird belastet und bildet sich nicht zurück.',
      ],
      steps: [
        { title: 'Beratung', text: 'Wir untersuchen, röntgen und besprechen, ob ein Implantat für Sie passt.' },
        { title: 'Planung', text: 'Digitale Planung und ein schriftlicher Kostenplan, bevor irgendetwas passiert.' },
        { title: 'Einsetzen', text: 'Ein kurzer Eingriff unter örtlicher Betäubung, meist unter einer Stunde.' },
        { title: 'Einheilen', text: 'Rund drei Monate wächst das Implantat ein. Sie tragen so lange ein Provisorium.' },
        { title: 'Krone', text: 'Die fertige Krone wird befestigt. Danach reicht die normale Vorsorge.' },
      ],
      faq: [
        {
          question: 'Tut das Einsetzen weh?',
          answer: 'Während des Eingriffs spüren Sie dank Betäubung nichts. Danach fühlt es sich oft an wie nach einer Zahnentfernung, Schmerzmittel helfen meist für ein bis zwei Tage.',
        },
        {
          question: 'Was zahlt die Krankenkasse?',
          answer: 'Die gesetzliche Kasse zahlt einen Festzuschuss für die Krone, das Implantat selbst ist Eigenleistung. Sie bekommen vorher einen schriftlichen Kostenplan.',
        },
        {
          question: 'Wie lange hält ein Implantat?',
          answer: 'Bei guter Pflege und regelmäßiger Vorsorge sehr lange, oft Jahrzehnte.',
        },
      ],
    },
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
    landing: {
      description:
        'Angst vor dem Zahnarzt? Am Lindenplatz nehmen wir uns Zeit, erklären jeden Schritt und vereinbaren ein Stopp-Zeichen. Ohne Vorwurf, egal wie lange es her ist.',
      headline: 'Angst vor dem Zahnarzt? Sie sind nicht allein.',
      intro:
        'Viele Menschen schieben den Termin jahrelang vor sich her. Bei uns gibt es dafür keinen Vorwurf. Wir fangen gemeinsam an, in Ihrem Tempo.',
      benefits: [
        'Ein erstes Gespräch ohne Behandlung, nur zum Kennenlernen.',
        'Ein vereinbartes Stopp-Zeichen: Hand heben, und wir pausieren sofort.',
        'Längere Termine, damit nichts unter Zeitdruck passiert.',
      ],
      steps: [
        { title: 'Anrufen', text: 'Sagen Sie gleich am Telefon, dass Sie Angst haben. Wir planen dann mehr Zeit ein.' },
        { title: 'Kennenlernen', text: 'Wir sprechen in Ruhe, ohne Behandlungsstuhl, über Ihre Erfahrungen und Wünsche.' },
        { title: 'Kleine Schritte', text: 'Wir beginnen mit dem Einfachsten und erklären vorher jeden Handgriff.' },
      ],
      faq: [
        {
          question: 'Mein letzter Besuch ist Jahre her. Ist das peinlich?',
          answer: 'Nein. Das hören wir oft, und es ist für uns kein Thema. Wichtig ist nur, dass Sie jetzt da sind.',
        },
        {
          question: 'Gibt es eine Behandlung im Schlaf?',
          answer: 'Für größere Behandlungen ist eine Sedierung möglich. Ob sie für Sie passt, besprechen wir im Vorgespräch.',
        },
      ],
    },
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

/** Ablauf beim ersten Termin, kurz und ohne Fachchinesisch */
export const firstVisitSteps: readonly string[] = [
  'Kurz anrufen oder per E-Mail einen Termin anfragen.',
  'Versichertenkarte mitbringen, den Anamnesebogen füllen wir gemeinsam aus.',
  'In Ruhe untersuchen, Befund erklären und erst dann über Behandlungen sprechen.',
];

/**
 * Unsere Versprechen statt Sternebewertungen.
 * Warum? Die Praxis ist fiktiv. Erfundene Bewertungen wären irreführend
 * (und bei echten Praxen sogar wettbewerbswidrig).
 */
export const promises: readonly string[] = [
  'Kein Vorwurf, egal wie lange Ihr letzter Besuch her ist.',
  'Kosten vorher schriftlich, ohne Überraschungen.',
  'Schmerzpatienten bekommen noch am selben Tag einen Termin.',
];

export const faq: readonly FaqItem[] = [
  {
    question: 'Nehmen Sie neue Patientinnen und Patienten auf?',
    answer: 'Ja. Rufen Sie uns an oder schreiben Sie eine E-Mail, wir melden uns innerhalb eines Werktags.',
  },
  {
    question: 'Was zahlt die gesetzliche Krankenkasse?',
    answer:
      'Kontrolluntersuchungen, Füllungen und viele Behandlungen übernimmt die Kasse. Zuzahlungen besprechen wir immer vorher und geben Ihnen einen schriftlichen Kostenplan.',
  },
  {
    question: 'Ich habe Angst vor dem Zahnarzt. Was nun?',
    answer:
      'Sagen Sie es uns gleich bei der Terminvergabe. Wir planen mehr Zeit ein, erklären jeden Schritt und vereinbaren ein Stopp-Zeichen.',
  },
  {
    question: 'Was tun bei Zahnschmerzen am Wochenende?',
    answer:
      'Außerhalb unserer Sprechzeiten hilft der zahnärztliche Notdienst Ihrer Region. Die aktuelle Notdienstpraxis finden Sie bei Ihrer Landeszahnärztekammer.',
  },
];

/** "Termin anfragen" öffnet vorerst eine E-Mail (es gibt kein Buchungssystem) */
export const appointmentHref = `mailto:${practice.email}?subject=${encodeURIComponent('Terminanfrage')}`;
