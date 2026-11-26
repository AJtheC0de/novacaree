# Spitex novacare – Website (Redesign-Vorschau)

Statische, responsive Website mit 11 Seiten, ohne Framework und ohne Anfragen an Drittanbieter (Schriften selbst gehostet). Sie bildet alle Inhalte von www.nova-care.ch ab.

| Seite | Datei |
|---|---|
| Startseite (Übersicht) | `index.html` |
| Dienstleistungen | `dienstleistungen.html` |
| Palliativpflege und Betreuung | `palliativpflege.html` |
| Geborgenheit für Menschen mit Demenz | `demenz.html` |
| Kosten und Tarife | `kosten-und-tarife.html` |
| Ärztliche Anordnung (PDF-Download) | `aerztliche-anordnung.html` |
| Leitbild | `leitbild.html` |
| Unser Team | `team.html` |
| Qualität | `qualitaet.html` |
| Karriere | `karriere.html` |
| Kontakt | `kontakt.html` |

## Inhalte pflegen

Alle Inhalte stehen zentral in **`content/site.json`**:

| Bereich | Schlüssel |
|---|---|
| Logo, Farben | `marke` |
| Telefon, Handy ausserhalb der Bürozeiten, E-Mail, Adresse | `kontakt` (gilt auf allen Seiten) |
| Bürozeiten | `buerozeiten` (gilt auf allen Seiten) |
| Menü (Desktop, Handy, Footer) | `navigation` |
| Startseite | `hero`, `leistungen`, `schwerpunkte`, `ueber_uns`, `team`, `gut_zu_wissen`, `kontakt_abschnitt` |
| Leistungen inkl. Detailpunkte | `leistungen.liste` |
| Tarife und Formular | `kosten` |
| Texte der Unterseiten, Seitentitel, Meta-Beschreibungen | `seiten` |
| Links zu Rechtstexten im Footer | `footer.rechtstexte` (z. B. `{ "text": "Impressum", "link": "impressum.html" }`) |

Danach im Projektordner ausführen:

```bash
node build.mjs
```

Das erzeugt alle HTML-Seiten neu. Nötig ist Node 18 oder neuer, Pakete braucht es keine. Die HTML-Dateien nicht direkt bearbeiten, sie werden beim nächsten Build überschrieben.

## Vor dem Livegang

1. **Hero-Bild ersetzen.** `assets/img/platzhalter/hero-pflege-*.jpg` ist ein Symbolbild (Unsplash-Lizenz) und zeigt nicht das novacare-Team. Ein freigegebenes Originalfoto einsetzen, die Pfade in `hero.bild` anpassen und `symbolbild` auf `false` setzen.
2. **`seite.vorschau_noindex` auf `false` setzen**, damit Suchmaschinen die Seiten indexieren.
3. **Impressum und Datenschutzerklärung** ergänzen (`footer.rechtstexte`). Die heutige Website stellt keine bereit.
4. **Tarife prüfen.** Die heutige Website nennt für den Höchstbetrag der Patientenbeteiligung «Stand 2020».
5. **Leitbild «rund um die Uhr»** mit den Bürozeiten und der Handynummer abgleichen.
6. **Weiterleitungen** von den alten Adressen einrichten (z. B. `/leitbild` → `/leitbild.html`, `/stellenangebote` → `/karriere.html`, `/kontaktinfo` → `/kontakt.html`, `/paliativpflege-und-betreuung` → `/palliativpflege.html`, `/geborgenheit-fur-menschen-mit-demenz` → `/demenz.html`, `/spitex-kosten-und-tarife-luzern` → `/kosten-und-tarife.html`, `/unser-team` → `/team.html`, `/qualitaet` → `/qualitaet.html`), damit bestehende Google-Einträge und Links weiter funktionieren.

## Struktur

```
*.html                ← generiert, nicht direkt bearbeiten
content/site.json     ← Inhalte
build.mjs             ← Generator (Layout, Startseite, Unterseiten)
assets/css/styles.css ← Gestaltung (Farben kommen aus site.json)
assets/js/main.js     ← Menüs, Header-Schatten, dezentes Einblenden
assets/docs/          ← Formular «Ärztliche Anordnung» (PDF von nova-care.ch)
assets/img/           ← Logo (Original-SVG), Favicon, Platzhalterbild
assets/fonts/         ← Source Serif 4 / Source Sans 3 (SIL Open Font License)
```
