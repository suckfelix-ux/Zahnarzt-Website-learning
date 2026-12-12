# Rechtliches: Stand und offene Fragen

Stand: 12.12.2026. Das ist keine Rechtsberatung, sondern eine technische Bestandsaufnahme.
Alles unter „Für den Anwalt“ bitte klären lassen, bevor die Seite öffentlich geht.

## Checkliste

| Punkt | Stand |
|---|---|
| Impressum | Seite steht, alle Angaben sind Platzhalter in `src/data/operator.ts`. **Vor dem Livegang ausfüllen.** |
| Datenschutzerklärung | Steht. Nennt Hosting (Platzhalter), keine Cookies, kein Tracking, keine externen Inhalte. |
| Google Fonts lokal | Nicht nötig: Die Seite nutzt nur Systemschriften, es wird keine Schrift von außen geladen. |
| Cookie-Banner | Nicht eingebaut, weil es keine Cookies, kein Tracking und keinen Zugriff auf den Gerätespeicher gibt. Kommt Analytics dazu, kommt vorher ein Banner mit „Alles ablehnen“. |
| Upload-Speicher privat | Es gibt keine Uploads und keine Formulare. Wird eins gebaut, muss der Speicher privat sein. |
| Barrierefreiheit | Kontraste WCAG AA nachgerechnet, Tastaturbedienung, Skip-Link, semantisches HTML. Formulare gibt es noch keine. |
| Bilder und Lizenzen | Nur selbst erstellte SVG-Illustrationen, keine Fotos, keine fremden Bilder. |
| Bewertungen | Keine. Statt Sternen stehen dort 3 Versprechen der Praxis. |
| Widerruf / Kündigungsbutton | Nicht nötig, es wird nichts verkauft und es gibt keine Verträge. |
| Demo-Hinweis | Band oben auf jeder Seite und im Footer: „keine echte Zahnarztpraxis“. |

## Für den Anwalt

1. **Impressumspflicht**: Ist ein privates, nicht kommerzielles Demo-Projekt „geschäftsmäßig“ im Sinne von § 5 DDG? Das Impressum ist vorsorglich angelegt.
2. **§ 18 Abs. 2 MStV**: Braucht die Demo einen „Verantwortlichen für den Inhalt“? Steht vorsorglich drin.
3. **Fiktive Praxis**: Reichen Demo-Band und Footer-Hinweis, damit niemand die Praxis für echt hält? Fiktive Personen tragen die Bezeichnungen „Dr.“ und „Zahnärztin/Zahnarzt“. Ist das unproblematisch?
4. **Fiktive Telefonnummer** `01234 56 78 90`: In Deutschland gibt es keine offiziell reservierten Fantasienummern. Es ist zu prüfen, ob die Nummer einem echten Anschluss gehört. Notfalls zeigen wir keine Nummer an.
5. **Hosting**: Nach der Wahl des Hosters sind Anbieter, Serverstandort, Drittlandübermittlung (z. B. USA), Auftragsverarbeitungsvertrag (Art. 28 DSGVO) und die Speicherdauer der Logdateien einzutragen und zu prüfen.
6. **Gesundheitsinformationen**: Reicht der Hinweis „ersetzt keine zahnärztliche Beratung“ im Impressum? Ist das Heilmittelwerbegesetz (HWG) bei einer fiktiven Praxis relevant?
7. **Barrierefreiheitsstärkungsgesetz (BFSG)**: Gilt wohl nicht für eine Demo ohne Verkauf. Bitte kurz bestätigen lassen.

Die markierten Stellen im Code findest du mit der Suche nach `RECHTLICH PRÜFEN`.
