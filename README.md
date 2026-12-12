# Zahnärzte am Lindenplatz (Lernprojekt)

Website einer **komplett fiktiven** Zahnarztpraxis, gebaut mit [Astro](https://astro.build) und TypeScript.
Alle Namen, Adressen, Texte und Illustrationen sind frei erfunden und selbst erstellt. Ziel: lernen,
wie man eine schnelle, barrierearme und gut wartbare Website baut.

## Schnellstart

Du brauchst [Node.js](https://nodejs.org) in Version 22.23.4 oder neuer (`node -v` zeigt deine Version).

```bash
# 1. Repository auf deinen Rechner holen
git clone https://github.com/suckfelix-ux/zahnarzt-website-learning.git
cd zahnarzt-website-learning

# 2. Abhängigkeiten installieren (legt den Ordner node_modules/ an)
npm install

# 3. Optional: Umgebungsvariablen anlegen
cp .env.example .env

# 4. Entwicklungsserver starten
npm run dev
```

Dann im Browser <http://localhost:4321> öffnen. Änderungen an Dateien erscheinen sofort.

## Befehle

| Befehl            | Was passiert                                                  |
| ----------------- | ------------------------------------------------------------- |
| `npm run dev`     | Startet den Entwicklungsserver mit Live-Reload                |
| `npm run check`   | Prüft TypeScript und Astro-Dateien auf Fehler                  |
| `npm run build`   | Prüft und baut die fertige Website nach `dist/`               |
| `npm run preview` | Zeigt den fertigen Build lokal an, so wie er online aussähe   |

## Projektstruktur

```text
public/              Dateien, die 1:1 ausgeliefert werden (z. B. favicon.svg)
src/
  components/        Wiederverwendbare Bausteine (Header, Footer, ...)
    bento/           Design-Bausteine: Tile (Kachel) und PaperStack (Dokument)
  data/practice.ts   Alle Praxisdaten an einer Stelle (Name, Zeiten, Team, ...)
  layouts/           Seitengerüst mit <head>, Header und Footer
  pages/             Jede Datei hier wird eine Seite (index.astro = Startseite)
  styles/global.css  Design-Tokens (Farben, Abstände) und Grundstyles
astro.config.mjs     Astro-Einstellungen
tsconfig.json        TypeScript im strengsten Modus
```

## Design: helles Bento-Layout

Alle Seiten bestehen aus abgerundeten Kacheln unterschiedlicher Größe in einem Raster
(1 Spalte Handy, 2 Tablet, 4 Desktop). Jede Kachel hat einen weichen Farbverlauf.
Farben: tiefes Navy und Champagner-Gold, Überschriften in Serifenschrift (Systemschrift, kein Download).
Dokumente wie der Anamnesebogen erscheinen als kleiner Papierstapel.

```astro
<div class="container bento">
  <Tile tone="sand" cols={2} rows={2} as="section">…</Tile>
  <Tile tone="alert">Nur für Notfälle</Tile>
  <PaperStack label="Anamnesebogen" note="PDF, 1 Seite" href="/anamnese.pdf" />
</div>
```

Farbtöne (`ivory`, `sand`, `navy`, `alert`) und Radien stehen als Tokens in
`src/styles/global.css`. Alle Verläufe sind auf WCAG-AA-Kontrast für den Text geprüft.

## Leistungsseiten (Landingpages)

`src/pages/leistungen/[slug].astro` ist eine Vorlage. Jede Leistung in `src/data/practice.ts`
mit einem `landing`-Objekt bekommt automatisch eine eigene Seite, z. B. `/leistungen/implantate`.

## Vor dem Livegang

Platzhalter in `src/data/operator.ts` ausfüllen (Impressum, Datenschutz) und die offenen Punkte in
[docs/rechtliches.md](docs/rechtliches.md) klären. Im Code sind sie mit `RECHTLICH PRÜFEN` markiert.

## Warum diese Entscheidungen?

- **Astro**: liefert standardmäßig fertiges HTML ohne JavaScript aus. Die Seite ist dadurch sehr schnell.
  JavaScript kommt nur dort hin, wo es wirklich gebraucht wird (aktuell nur das Mobile-Menü, unter 1 KB).
- **Statische Seiten (SSG)**: Die Seiten werden einmal beim Build erzeugt und können von jedem CDN
  ausgeliefert werden. Kein Server, nichts, was abstürzen kann.
- **TypeScript (strictest)**: Tippfehler und fehlende Daten fallen beim Build auf, nicht erst beim Besucher.
- **System-Schriften und SVG-Illustrationen**: keine Downloads für Fonts oder Fotos, kein Layout-Springen.
- **Barrierefreiheit**: Skip-Link, sichtbarer Tastatur-Fokus, semantisches HTML, Farbkontraste nach WCAG AA.

## Git-Workflow

- Pro Feature ein Branch, z. B. `feat/leistungsseiten`, `fix/menue-mobil`, `exp/dark-mode`.
- Commit-Nachrichten nach [Conventional Commits](https://www.conventionalcommits.org/de/):
  `feat: ...` (neue Funktion), `fix: ...` (Fehler behoben), `docs: ...`, `style: ...`, `chore: ...`.
- Vor dem Pull Request einmal `npm run build` laufen lassen: Wenn das grün ist, passt der Code.
