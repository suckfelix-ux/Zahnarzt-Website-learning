/**
 * Betreiber dieser Website (für Impressum und Datenschutzerklärung).
 *
 * Achtung: Das hier sind PLATZHALTER. Vor dem Livegang mit echten Daten
 * ersetzen, sonst ist das Impressum unvollständig. Nichts davon erfinden.
 * Nicht zu verwechseln mit src/data/practice.ts: die Praxis ist fiktiv,
 * der Betreiber der Demo ist eine echte Person.
 */
export const operator = {
  name: '[VORNAME NACHNAME]',
  street: '[STRASSE HAUSNUMMER]',
  city: '[PLZ ORT]',
  email: '[E-MAIL]',
  /** Zweiter schneller Kontaktweg neben E-Mail (§ 5 DDG), z. B. Telefon */
  phone: '[TELEFON]',
  /** Wo die Seite liegt, z. B. "Netlify, Inc., 512 2nd Street, San Francisco, USA" */
  hosting: '[HOSTING-ANBIETER, ANSCHRIFT]',
  /** Wie lange der Hoster Server-Logdateien aufbewahrt, laut seiner Datenschutzerklärung */
  logRetention: '[SPEICHERDAUER LOGDATEIEN]',
} as const;
