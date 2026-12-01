# boersenverein.at — Neuentwurf

Statischer Entwurf der kompletten Website. Eine HTML-Datei pro Seite, eine
gemeinsame `site.css`, ein 12-Zeilen-Skript für das Mobilmenü. Kein Build,
kein CMS, kein Framework — kopierbar auf jeden Webspace.

## Seiten

| Datei | Ersetzt |
| --- | --- |
| `index.html` | `/` |
| `verein.html` | `/ueber-uns/` + `/verein/` |
| `vorstand.html` | `/vorstand/` + `/beirat/` |
| `events.html` | `/events/` |
| `boersenfuehrerschein.html` | `/bfs/` |
| `how-to-pitch.html` | `/htp/` |
| `trading-competition.html` | `/trading-competition/` |
| `netzwerk-partner.html` | `/netzwerk-partner/` |
| `mitgliedschaft.html` | `/mitgliedschaft/` + `/mitglied-werden/` + `/zeitschriften/` |
| `impressum.html` | `/impressum/` |
| `datenschutz.html` | `/datenschutz/` (Bestandstext ist zu übernehmen) |

## Was bewusst entfernt wurde

- **Das Event-Archiv 2021–2024.** Rund 60 ausformulierte Einzelevents, alle
  abgelaufen, viele mit toten Anmeldelinks und dem Stempel „Stand der Angaben:
  12. März 2024“. Ersetzt durch sechs Rückblick-Einträge und den Verweis auf
  das Mitgliederportal, das die Termine ohnehin führt.
- **Die Dropdown-Navigation.** Zehn Seiten brauchen kein zweistufiges Menü.
  Sechs flache Einträge oben, die Event-Unterseiten über eine Subnavigation
  auf der Events-Seite.
- **Die Zwischenseite `/ueber-uns/`**, die nur auf `/verein/` weiterleitete.
- **Die Suchfunktion.** Bei zehn Seiten kostet sie mehr Pflege als sie bringt.
- **Die Einzelseiten abgelaufener Formate** (`/event-navigator/`, `/innsights/`,
  `/live/`, `/streitgespraech/`, `/debattier-workshop/`). InnSights lebt als
  Format-Karte auf der Events-Seite weiter.
- **Die kaputten Zähler auf der Startseite**, die „0 Mitglieder“, „0 Vorstände“,
  „0 Teams“ anzeigten. Ersetzt durch drei belegte Angaben.
- **Die dekorativen Elementor-Grafiken** (`Unterstrichen.png`, `Punkte-deko.png`).
  Deren Funktion übernimmt die 3-px-Regel aus dem CI-Blatt.
- **Das Newsletter-Formular auf jeder Unterseite.** Steht jetzt einmal, auf
  der Mitgliedschaftsseite.
- **Das dreifach dupliziertes Manifest-Bild** und der doppelt eingefügte
  Vortragstext auf der Events-Seite.

## Fotos

Alle Fotos liegen lokal in `website/img/` — es sind die Aufnahmen vom
Shooting 03/2026 und die Vorstandsportraits. Die alten Bilder von 2020
(Treppe, Parkbank, Hauptuni, Triumphpforte, Gruppenfoto) sind ersetzt.
Lizenzfreies Stockmaterial war damit nicht nötig.

Nur die Partner- und Netzwerklogos werden noch von
`boersenverein.at/wp-content/…` geladen. Die sollten ebenfalls nach
`website/img/` kopiert werden, damit die Seite unabhängig vom alten
WordPress läuft.

## Instagram

Der Block auf der Startseite verlinkt auf `@boersenverein.ibk`. Die vier
Kacheln sind fest eingesetzte Bilder (`img/ig-1.jpg` … `ig-4.jpg`) — sie
lassen sich in einer Minute austauschen.

**Automatisch die neuesten Posts anzeigen** geht auf einer rein statischen
Seite nicht ohne Hilfsmittel, weil Instagram dafür ein Zugangstoken braucht,
das alle 60 Tage erneuert werden muss. Drei realistische Wege:

1. **Fertiges Widget einbinden** (ein `<script>`-Tag, kein Server nötig):
   LightWidget, SnapWidget, Elfsight oder EmbedSocial. Kostenlose Stufen mit
   Anbieter-Branding, bezahlt ab ca. 5–10 € im Monat. Schnellster Weg —
   braucht aber einen Absatz in der Datenschutzerklärung, weil ein
   Drittanbieter geladen wird.
2. **Instagram Basic Display / Graph API selbst abfragen** und die letzten
   Posts als JSON-Datei neben die Seite legen, per Cronjob oder GitHub Action
   einmal täglich. Kostet nichts, keine Drittanbieter im Browser, braucht
   aber einmal Einrichtung durch Team IT.
3. **Von Hand pflegen** — die vier Kacheln einmal im Semester tauschen. Für
   einen Verein oft völlig ausreichend.

## Event-Kalender aus Webling

`calendar.js` liest den öffentlichen ICS-Link
(`abvinnsbruck.webling.ch/calendar/ics/…`), filtert die kommenden Termine
und rendert die nächsten sechs auf der Events-Seite. Kein Plugin, keine
Datenbank.

Ein Vorbehalt: der Browser darf eine Datei von einer fremden Domain nur
lesen, wenn diese den Header `Access-Control-Allow-Origin` mitsendet. Ob
Webling das tut, lässt sich erst auf dem echten Server prüfen. Falls nicht,
zeigt die Seite automatisch den Hinweis mit Abo-Link und Portal-Button —
sie bricht also nicht. Zwei Auswege für diesen Fall:

- Die ICS-Datei per Cronjob täglich auf den eigenen Webspace spiegeln und in
  `calendar.js` die Konstante `ICS` auf den lokalen Pfad umstellen. Das ist
  die robusteste Variante.
- Webling fragen, ob CORS für die Kalender-Endpoints aktiviert werden kann.

## Was noch fehlt

1. **E-Mail-Adressen im Vorstand.** Auf der alten Seite zeigt „Team Events“
   auf `trading@` und „Team Trading“ auf `events@` — offenbar vertauscht. Im
   Entwurf steht jeweils die passende Adresse; bitte gegenprüfen.
2. **Portrait von Alexander Zeiski** (Team Legal) fehlt noch.
3. **ZVR-Zahl und Vereinsbehörde** im Impressum.
4. **Datenschutzerklärung** — bestehenden, geprüften Text übernehmen.
5. **Aktuelle Termine.** Die Börsenführerschein-Reihe zeigt die Termine der
   letzten Reihe (Mai/Juni 2026).
6. **Schriftdateien.** Nunito Sans lädt über `tokens/fonts.css`; selbst
   gehostete `.woff2`-Dateien wären besser.

## Mobilgeräte

Ja. Ein Layout, keine zweite mobile Version: Der Container ist
`max-width`-basiert, alle Raster sind `auto-fit`/`minmax` und brechen von
selbst um, Bilder sind `max-width:100%`. Ab 1150 px klappt die Navigation in
ein Menü mit Vollbreiten-Einträgen (Tap-Fläche > 44 px), ab 860 px wird der
Instagram-Block einspaltig, ab 640 px die Termin-Zeilen. Getestet von 360 px
bis 1920 px.

## Pflege

Text ändern: die betreffende `.html` öffnen, Absatz überschreiben. Gestaltung
ändern: `site.css`. Farben, Abstände und Schriftgrößen kommen aus den Tokens
des Design Systems (`../styles.css`) — wer dort etwas ändert, ändert es auf
allen Seiten.

Header und Footer stehen absichtlich in jeder Datei. Bei elf Seiten ist das
weniger fehleranfällig als ein Include-Mechanismus, der einen Server oder
einen Build braucht. Wird ein Navigationspunkt ergänzt, ist er in elf Dateien
zu ergänzen — am schnellsten mit Suchen-und-Ersetzen über den Ordner.
