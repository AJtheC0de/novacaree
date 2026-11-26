// Erzeugt alle Seiten der Website aus content/site.json.
// Aufruf im Projektordner:  node build.mjs
// Keine Abhängigkeiten nötig (Node 18+).

import { readFileSync, writeFileSync } from "node:fs";

const site = JSON.parse(readFileSync(new URL("./content/site.json", import.meta.url), "utf8"));
const {
  seite, marke, kontakt, buerozeiten, navigation, hero, leistungen, schwerpunkte, kosten,
  ueber_uns, team, karriere, gut_zu_wissen, kontakt_abschnitt, footer, seiten,
} = site;

// HTML-sicher ausgeben
const e = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- Icons (24×24, Linienstil, erben currentColor) ----------
const ICONS = {
  weiter: '<path d="m9 6 6 6-6 6"/>',
  pfeil: '<path d="M5 12h14m0 0-5-5m5 5-5 5"/>',
  unten: '<path d="m6 9 6 6 6-6"/>',
  download: '<path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"/>',
  dokument: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  qualitaet: '<path d="M12 3 5 6v5.5c0 4.3 3 7.9 7 9.5 4-1.6 7-5.2 7-9.5V6l-7-3z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  franken: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>',
  karriere: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18"/>',
  telefon: '<path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  ort: '<path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  uhr: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  mond: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
  haken: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  // Leistungen
  beratung: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" transform="translate(1 0)"/><path d="M8 9h7M8 12h4"/>',
  behandlung: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',
  grundpflege: '<path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.8a4.3 4.3 0 0 1 7.5 2.7c0 5.4-7.5 10-7.5 10z"/>',
  betreuung: '<circle cx="9" cy="8" r="3"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M14 14.6a4.5 4.5 0 0 1 6.5 4.4"/>',
  palliativ: '<path d="M12 21c0-5 0-8-4-11 3 0 4 1.5 4 1.5S13 10 16 10c-4 3-4 6-4 11z"/><path d="M12 11.5C12 8 10 5 7 4c0 3 1.5 5.5 5 7.5zM12 11.5C12 8 14 5 17 4c0 3-1.5 5.5-5 7.5z"/>',
  haushalt: '<path d="M4 11 12 4.5 20 11"/><path d="M6 9.5V19h12V9.5"/><path d="M10 19v-5h4v5"/>',
};
const icon = (name, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;

const tel = (link, text, cls = "") => `<a${cls ? ` class="${cls}"` : ""} href="tel:${e(link)}">${e(text)}</a>`;
const logo = (cls, loading = "eager") =>
  `<img class="${cls}" src="${e(marke.logo)}" alt="${e(marke.logo_alt)}" width="${marke.logo_breite}" height="${marke.logo_hoehe}" loading="${loading}">`;
const mehrLink = (l, cls = "link-mehr") => (l ? `<a class="${cls}" href="${e(l.ziel)}">${e(l.text)}${icon("pfeil")}</a>` : "");
const punkteListe = (punkte) =>
  `<ul class="punkte" role="list">
              ${punkte.map((p) => `<li>${icon("haken")}<span>${e(p)}</span></li>`).join("\n              ")}
            </ul>`;
const zeitenText = buerozeiten.map((b) => `${b.tage_kurz || b.tage}: ${b.zeiten.join(" und ")}`).join(" · ");

const f = marke.farben;
const farbVariablen = `
  :root {
    --c-logo-gruen: ${f.logo_gruen};
    --c-logo-blau: ${f.logo_blau};
    --c-akzent: ${f.akzent};
    --c-akzent-hover: ${f.akzent_hover};
    --c-akzent-hell: ${f.akzent_hell};
    --c-blau-hell: ${f.blau_hell};
    --c-hintergrund: ${f.hintergrund};
    --c-flaeche: ${f.flaeche};
    --c-text: ${f.text};
    --c-text-gedaempft: ${f.text_gedaempft};
    --c-linie: ${f.linie};
  }`;

// ---------- Navigation ----------
const aktuell = (ziel, datei) => (ziel === datei ? ' aria-current="page"' : "");

function navDesktop(datei) {
  return navigation
    .map((n, i) => {
      if (!n.kinder) return `<li><a class="nav__link" href="${e(n.ziel)}"${aktuell(n.ziel, datei)}>${e(n.text)}</a></li>`;
      const id = `nav-gruppe-${i}`;
      const aktiv = n.kinder.some((k) => k.ziel === datei);
      return `<li class="nav__gruppe${aktiv ? " ist-aktiv" : ""}">
            <button class="nav__link nav__gruppe-knopf" type="button" aria-expanded="false" aria-controls="${id}">${e(n.text)}${icon("unten", "icon nav__pfeil")}</button>
            <div class="nav__dropdown" id="${id}">
              <ul role="list">
                ${n.kinder
                  .map((k) => `<li><a class="nav__link nav__unterlink" href="${e(k.ziel)}"${aktuell(k.ziel, datei)}><span class="nav__unterlink-titel">${e(k.text)}</span>${k.info ? `<span class="nav__unterlink-info">${e(k.info)}</span>` : ""}</a></li>`)
                  .join("\n                ")}
              </ul>
            </div>
          </li>`;
    })
    .join("\n          ");
}

function navMobil(datei) {
  const link = (k) => `<li><a class="nav__link mobilmenu__link" href="${e(k.ziel)}"${aktuell(k.ziel, datei)}><span>${e(k.text)}</span>${icon("weiter")}</a></li>`;
  return navigation
    .map((n) => {
      if (!n.kinder) return `<div class="mobilmenu__gruppe"><ul class="mobilmenu__liste" role="list">${link(n)}</ul></div>`;
      return `<div class="mobilmenu__gruppe">
          <p class="mobilmenu__gruppentitel">${e(n.text)}</p>
          <ul class="mobilmenu__liste" role="list">
            ${n.kinder.map(link).join("\n            ")}
          </ul>
        </div>`;
    })
    .join("\n        ");
}

// ---------- Gemeinsames Layout ----------
function layout({ datei, titel, beschreibung, inhalt, startseite = false }) {
  const kanonisch = new URL(startseite ? "" : datei, seite.url).href;
  const rechtstexte = (footer.rechtstexte || []).map((r) => `<li><a href="${e(r.link)}">${e(r.text)}</a></li>`).join("");
  const jahr = new Date().getFullYear();
  const footerSpalten = navigation
    .filter((n) => n.kinder)
    .map(
      (n) => `<div class="footer__spalte">
        <p class="footer__titel">${e(n.text)}</p>
        <ul role="list">
          ${n.kinder.map((k) => `<li><a href="${e(k.ziel)}">${e(k.text)}</a></li>`).join("\n          ")}
        </ul>
      </div>`
    )
    .join("\n      ");
  const footerEinzeln = navigation.filter((n) => !n.kinder);

  return `<!doctype html>
<html lang="${e(seite.sprache)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${e(titel)}</title>
  <meta name="description" content="${e(beschreibung)}">
  ${seite.vorschau_noindex ? '<meta name="robots" content="noindex, nofollow"><!-- Vorschau: vor Livegang in content/site.json "vorschau_noindex": false setzen -->' : `<link rel="canonical" href="${e(kanonisch)}">`}
  <meta name="theme-color" content="${e(f.hintergrund)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="de_CH">
  <meta property="og:title" content="${e(titel)}">
  <meta property="og:description" content="${e(beschreibung)}">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/source-serif-4-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/source-sans-3-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/styles.css">
  <style>${farbVariablen}
  </style>
  <script>document.documentElement.classList.add("js");</script>
  ${startseite ? `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: marke.name,
    url: seite.url,
    telephone: kontakt.telefon_link,
    email: kontakt.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: kontakt.strasse,
      postalCode: kontakt.plz_ort.split(" ")[0],
      addressLocality: kontakt.plz_ort.split(" ").slice(1).join(" "),
      addressCountry: "CH",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:30", closes: "12:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "13:30", closes: "17:00" },
    ],
  })}</script>` : ""}
</head>
<body id="top"${startseite ? ' class="startseite"' : ""}>
  <a class="skip-link" href="#inhalt">Direkt zum Inhalt</a>

  <header class="header">
    <div class="container header__inner">
      <a class="header__logo" href="index.html" aria-label="${e(marke.kurzname)} – zur Startseite"${startseite ? ' aria-current="page"' : ""}>
        ${logo("logo")}
      </a>

      <nav class="nav" aria-label="Hauptnavigation">
        <ul class="nav__liste" role="list">
          ${navDesktop(datei)}
        </ul>
      </nav>

      <div class="header__aktionen">
        <a class="btn btn--primary header__anruf" href="tel:${e(kontakt.telefon_link)}" aria-label="Jetzt anrufen: ${e(kontakt.telefon)}">
          ${icon("telefon")}<span class="header__anruf-lang" aria-hidden="true">Jetzt anrufen</span><span class="header__anruf-kurz" aria-hidden="true">Anrufen</span>
        </a>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mobilmenu">
          <span class="nav__toggle-linien" aria-hidden="true"><span></span><span></span><span></span></span>
          <span class="visually-hidden">Menü</span>
        </button>
      </div>
    </div>

    <!-- Mobiles Menü (unter 900 px) -->
    <div class="mobilmenu" id="mobilmenu">
      <nav class="mobilmenu__nav" aria-label="Hauptnavigation mobil">
        ${navMobil(datei)}
      </nav>
      <div class="mobilmenu__kontakt">
        <p class="mobilmenu__label">${e(kontakt.telefon_hinweis)}</p>
        <a class="mobilmenu__nummer" href="tel:${e(kontakt.telefon_link)}">${icon("telefon")}${e(kontakt.telefon)}</a>
        <p class="mobilmenu__zeiten">${e(zeitenText)}</p>
        <p class="mobilmenu__label mobilmenu__label--abstand">Ausserhalb der Bürozeiten</p>
        <a class="mobilmenu__nummer mobilmenu__nummer--zweit" href="tel:${e(kontakt.telefon_ausserhalb_link)}">${icon("mond")}${e(kontakt.telefon_ausserhalb)}</a>
      </div>
    </div>
  </header>

  <main id="inhalt">
${inhalt}
  </main>

  <!-- ============ FOOTER ============ -->
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__marke">
        <a href="index.html" class="footer__logo" aria-label="${e(marke.kurzname)} – zur Startseite">${logo("logo logo--footer", "lazy")}</a>
        <p class="footer__adresse"><strong>${e(marke.name)}</strong><br>${e(kontakt.strasse)}<br>${e(kontakt.plz_ort)}</p>
      </div>
      ${footerSpalten}
      <div class="footer__spalte">
        <p class="footer__titel">Kontakt</p>
        <ul role="list">
          <li>Telefon ${tel(kontakt.telefon_link, kontakt.telefon)}</li>
          <li>Ausserhalb der Bürozeiten ${tel(kontakt.telefon_ausserhalb_link, kontakt.telefon_ausserhalb)}</li>
          <li><a href="mailto:${e(kontakt.email)}">${e(kontakt.email)}</a></li>
          ${footerEinzeln.map((n) => `<li><a href="${e(n.ziel)}">${e(n.text)}</a></li>`).join("\n          ")}
        </ul>
      </div>
    </div>
    <div class="container footer__unten">
      <p>© ${jahr} ${e(marke.name)}</p>
      ${rechtstexte ? `<ul class="footer__recht" role="list">${rechtstexte}</ul>` : ""}
    </div>
  </footer>

  <script src="assets/js/main.js" defer></script>
</body>
</html>
`;
}

// ---------- Bausteine ----------
const kontaktKarten = () => `<div class="kontakt__grid">
          <div class="karte karte--haupt">
            <h3 class="karte__titel">${icon("telefon")} Telefon</h3>
            <p class="karte__label">${e(kontakt.telefon_hinweis)}</p>
            ${tel(kontakt.telefon_link, kontakt.telefon, "kontakt__nummer")}
            <a class="btn btn--primary btn--block" href="tel:${e(kontakt.telefon_link)}">${icon("telefon")} Jetzt anrufen</a>

            <div class="ausserhalb">
              <h4 class="ausserhalb__titel">${icon("mond")} Ausserhalb der Bürozeiten</h4>
              <p>${e(kontakt.telefon_ausserhalb_hinweis)}</p>
              ${tel(kontakt.telefon_ausserhalb_link, kontakt.telefon_ausserhalb, "kontakt__nummer kontakt__nummer--klein")}
            </div>
          </div>

          <div class="karte">
            <h3 class="karte__titel">${icon("uhr")} Bürozeiten</h3>
            <dl class="zeiten">
              ${buerozeiten
                .map(
                  (b) => `<div class="zeiten__zeile">
                <dt>${e(b.tage)}</dt>
                ${b.zeiten.map((z) => `<dd>${e(z)}</dd>`).join("\n                ")}
              </div>`
                )
                .join("\n              ")}
            </dl>

            <h3 class="karte__titel karte__titel--abstand">${icon("mail")} E-Mail</h3>
            <a class="kontakt__link" href="mailto:${e(kontakt.email)}">${e(kontakt.email)}</a>
          </div>

          <div class="karte">
            <h3 class="karte__titel">${icon("ort")} Adresse</h3>
            <address>
              ${e(marke.name)}<br>
              ${e(kontakt.strasse)}<br>
              ${e(kontakt.plz_ort)}
            </address>
            <a class="kontakt__link" href="${e(kontakt.karten_link)}" rel="noopener" target="_blank">Route planen<span class="visually-hidden"> (öffnet in neuem Fenster)</span></a>
            <p class="kontakt__fax">Fax ${e(kontakt.fax)}</p>

            <p class="kontakt__person">
              <span class="karte__label">Ansprechperson</span>
              <strong>${e(kontakt.ansprechperson)}</strong><br>${e(kontakt.ansprechperson_funktion)}
            </p>
          </div>
        </div>`;

const tarifTabellen = () =>
  kosten.tabellen
    .map(
      (t) => `<div class="tarif">
              <table class="tarif__tabelle">
                <caption>${e(t.titel)}</caption>
                <thead><tr><th scope="col">Leistung</th><th scope="col">${e(t.spalte)}</th></tr></thead>
                <tbody>
                  ${t.zeilen
                    .map(
                      (z) => `<tr><th scope="row">${e(z.leistung)}${z.hinweis ? `<span class="tarif__hinweis">${e(z.hinweis)}</span>` : ""}</th><td><span class="tarif__preis">${e(z.preis)}</span>${z.einheit ? `<span class="tarif__einheit">${e(z.einheit)}</span>` : ""}</td></tr>`
                    )
                    .join("\n                  ")}
                </tbody>
              </table>
            </div>`
    )
    .join("\n            ");

const anordnungKarte = () => {
  const a = kosten.anordnung;
  return `<div class="anordnung">
            <span class="anordnung__icon">${icon("dokument")}</span>
            <h2 class="anordnung__titel">${e(a.titel)}</h2>
            <p>${e(a.text)}</p>
            <a class="btn btn--primary btn--block" href="${e(a.datei)}" download>${icon("download")} ${e(a.datei_text)}</a>
            <p class="anordnung__info">${e(a.datei_info)}</p>
            <dl class="anordnung__daten">
              <div><dt>ZSR-Nummer</dt><dd>${e(a.zsr)}</dd></div>
              <div><dt>Fax</dt><dd>${e(kontakt.fax)}</dd></div>
              <div><dt>E-Mail</dt><dd><a href="mailto:${e(kontakt.email)}">${e(kontakt.email)}</a></dd></div>
            </dl>
          </div>`;
};

// Kleine Kontaktkarte für die Seitenleiste der Unterseiten
const kontaktKurz = () => `<div class="seitenkontakt">
            <p class="seitenkontakt__titel">Fragen? Wir sind für Sie da.</p>
            <a class="seitenkontakt__nummer" href="tel:${e(kontakt.telefon_link)}">${icon("telefon")}${e(kontakt.telefon)}</a>
            <p class="seitenkontakt__zeiten">${e(zeitenText)}</p>
            <a class="btn btn--primary btn--block" href="tel:${e(kontakt.telefon_link)}">${icon("telefon")} Jetzt anrufen</a>
            <p class="seitenkontakt__ausserhalb">Ausserhalb der Bürozeiten:<br>${tel(kontakt.telefon_ausserhalb_link, kontakt.telefon_ausserhalb)}</p>
            <a class="seitenkontakt__mail" href="mailto:${e(kontakt.email)}">${icon("mail")}${e(kontakt.email)}</a>
          </div>`;

// Textblöcke: Überschrift, Zitat, Absätze, Punkte
const bloecke = (liste = []) =>
  liste
    .map(
      (b) => `<section class="textblock">
            <h2>${e(b.h2)}</h2>
            ${b.zitat ? `<blockquote class="zitat"><p>«${e(b.zitat)}»</p></blockquote>` : ""}
            ${(b.absaetze || []).map((p) => `<p>${e(p)}</p>`).join("\n            ")}
            ${b.punkte ? punkteListe(b.punkte) : ""}
          </section>`
    )
    .join("\n          ");

// Abschluss jeder Unterseite: verwandte Seiten aus derselben Gruppe
function weitereSeiten(datei) {
  const gruppe = navigation.find((n) => n.kinder && n.kinder.some((k) => k.ziel === datei));
  const liste = (gruppe ? gruppe.kinder : navigation.filter((n) => !n.kinder)).filter((k) => k.ziel !== datei);
  if (!liste.length) return "";
  return `<section class="abschnitt abschnitt--kompakt weitere" aria-labelledby="weitere-titel">
      <div class="container">
        <h2 class="weitere__titel" id="weitere-titel">${gruppe ? `Mehr zu «${e(gruppe.text)}»` : "Weitere Themen"}</h2>
        <ul class="weitere__liste" role="list">
          ${liste
            .map((k) => `<li><a class="weitere__link" href="${e(k.ziel)}"><span><strong>${e(k.text)}</strong>${k.info ? `<span>${e(k.info)}</span>` : ""}</span>${icon("pfeil")}</a></li>`)
            .join("\n          ")}
        </ul>
      </div>
    </section>`;
}

const anrufBand = () => `<section class="anrufband" aria-labelledby="anrufband-titel">
      <div class="container anrufband__inner">
        <div>
          <h2 id="anrufband-titel">Persönlich beraten lassen</h2>
          <p>${e(kontakt_abschnitt.text)}</p>
        </div>
        <div class="anrufband__aktionen">
          <a class="btn btn--hell btn--gross" href="tel:${e(kontakt.telefon_link)}">${icon("telefon")} <span>Jetzt anrufen <span class="btn__nummer">${e(kontakt.telefon)}</span></span></a>
          <a class="anrufband__link" href="kontakt.html">Alle Kontaktangaben${icon("pfeil")}</a>
        </div>
      </div>
    </section>`;

// Seitenkopf der Unterseiten mit Brotkrumen
function seitenkopf(s) {
  return `<section class="seitenkopf" aria-labelledby="seiten-titel">
      <div class="container">
        <nav class="brotkrumen" aria-label="Sie sind hier">
          <ol role="list">
            <li><a href="index.html">Startseite</a></li>
            ${s.gruppe ? `<li><span>${e(s.gruppe)}</span></li>` : ""}
            <li><span aria-current="page">${e(s.titel)}</span></li>
          </ol>
        </nav>
        <h1 id="seiten-titel">${e(s.h1)}</h1>
        ${s.lead ? `<p class="seitenkopf__lead">${e(s.lead)}</p>` : ""}
      </div>
    </section>`;
}

// Unterseite mit Inhalt links und Seitenleiste rechts
function unterseite(s, hauptinhalt, { seitenleiste = kontaktKurz(), breit = false } = {}) {
  return layout({
    datei: s.datei,
    titel: `${s.titel} – Spitex novacare Luzern`,
    beschreibung: s.meta,
    inhalt: `    ${seitenkopf(s)}

    <section class="abschnitt abschnitt--seite" aria-label="Inhalt">
      <div class="container seite__grid${breit ? " seite__grid--breit" : ""}">
        <div class="seite__inhalt">
          ${hauptinhalt}
        </div>
        <aside class="seite__leiste" aria-label="Kontakt und Hinweise">
          ${seitenleiste}
        </aside>
      </div>
    </section>

    ${weitereSeiten(s.datei)}

    ${anrufBand()}`,
  });
}

// =====================================================================
// STARTSEITE
// =====================================================================
const b = hero.bild;
const titelAkzent = hero.titel_akzent;
const heroTitel = titelAkzent && hero.titel.endsWith(` ${titelAkzent}`)
  ? `${e(hero.titel.slice(0, -titelAkzent.length).trimEnd())} <span>${e(titelAkzent)}</span>`
  : e(hero.titel);

const startInhalt = `    <!-- ============ HERO ============ -->
    <section class="hero" aria-labelledby="hero-titel">
      <div class="container hero__grid">
        <div class="hero__text">
          <p class="vorzeile">${e(hero.vorzeile)}</p>
          <h1 id="hero-titel">${heroTitel}</h1>
          <p class="hero__lead">${e(hero.text)}</p>
          <div class="hero__aktionen">
            <a class="btn btn--primary btn--gross" href="tel:${e(kontakt.telefon_link)}">
              ${icon("telefon")}
              <span>${e(hero.button_anrufen)} <span class="btn__nummer">${e(kontakt.telefon)}</span></span>
            </a>
            <a class="btn btn--sekundaer" href="#leistungen">${e(hero.link_leistungen)}</a>
          </div>
        </div>

        <div class="hero__motiv">
          <figure class="hero__bild">
            <!-- ${e(b._platzhalter)} -->
            <img
              src="${e(b.klein)}"
              srcset="${e(b.klein)} 800w, ${e(b.gross)} 1400w"
              sizes="(min-width: 1240px) 520px, (min-width: 900px) 42vw, 100vw"
              width="${b.breite}" height="${b.hoehe}"
              alt="${e(b.alt)}"
              fetchpriority="high"
              ${b.symbolbild ? 'data-platzhalter="austauschbar"' : ""}>
            ${b.symbolbild ? '<figcaption class="hero__bildhinweis">Symbolbild</figcaption>' : ""}
          </figure>
          <p class="hero__hinweis"><span class="hero__hinweis-icon">${icon("haken")}</span> ${e(hero.hinweis)}</p>
        </div>
      </div>
    </section>

    <!-- ============ LEISTUNGEN ============ -->
    <section class="abschnitt leistungen" id="leistungen" aria-labelledby="leistungen-titel" tabindex="-1">
      <div class="container">
        <div class="abschnitt__kopf abschnitt__kopf--mit-link">
          <div>
            <h2 id="leistungen-titel">${e(leistungen.titel)}</h2>
            <p class="abschnitt__einleitung">${e(leistungen.einleitung)}</p>
          </div>
          ${mehrLink(leistungen.alle_link)}
        </div>
        <ul class="leistungen__liste" role="list">
          ${leistungen.liste
            .map(
              (l) => `<li class="leistung reveal">
            <a class="leistung__link" href="dienstleistungen.html#${e(l.anker)}">
              <span class="leistung__icon">${icon(l.icon)}</span>
              <h3 class="leistung__titel">${e(l.titel)}</h3>
              <p>${e(l.text)}</p>
            </a>
          </li>`
            )
            .join("\n          ")}
        </ul>
        <p class="leistungen__kosten">
          ${e(leistungen.kosten_hinweis)}
          <a href="${e(leistungen.kosten_link)}">${e(leistungen.kosten_link_text)}</a>
        </p>
      </div>
    </section>

    <!-- ============ SCHWERPUNKTE ============ -->
    <section class="abschnitt schwerpunkte" aria-labelledby="schwerpunkte-titel">
      <div class="container">
        <div class="abschnitt__kopf">
          <p class="vorzeile">${e(schwerpunkte.vorzeile)}</p>
          <h2 id="schwerpunkte-titel">${e(schwerpunkte.titel)}</h2>
        </div>
        <div class="schwerpunkte__grid">
          ${schwerpunkte.eintraege
            .map(
              (s) => `<article class="schwerpunkt reveal" aria-labelledby="${e(s.id)}-titel">
            <span class="schwerpunkt__icon">${icon(s.icon)}</span>
            <h3 class="schwerpunkt__titel" id="${e(s.id)}-titel">${e(s.titel)}</h3>
            <p>${e(s.absaetze[0])}</p>
            ${s.zitat ? `<blockquote class="schwerpunkt__zitat"><p>«${e(s.zitat)}»</p></blockquote>` : ""}
            ${mehrLink(s.link)}
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <!-- ============ ÜBER UNS ============ -->
    <section class="abschnitt ueber" id="ueber-uns" aria-labelledby="ueber-titel" tabindex="-1">
      <div class="container ueber__grid">
        <div class="ueber__text reveal">
          <p class="vorzeile">${e(ueber_uns.vorzeile)}</p>
          <h2 id="ueber-titel">${e(ueber_uns.titel)}</h2>
          ${ueber_uns.absaetze.map((p) => `<p>${e(p)}</p>`).join("\n          ")}
          ${mehrLink(ueber_uns.link, "link-mehr link-mehr--hell")}
        </div>
        <div class="ueber__werte reveal">
          <ul class="werte" role="list">
            ${ueber_uns.werte
              .map(
                (w) => `<li class="wert">
              <span class="wert__haken">${icon("haken")}</span>
              <div><strong>${e(w.titel)}</strong> ${e(w.text)}</div>
            </li>`
              )
              .join("\n            ")}
          </ul>
          <p class="leitsatz">«${e(ueber_uns.leitsatz)}»</p>
        </div>
      </div>
    </section>

    <!-- ============ TEAM UND QUALITÄT ============ -->
    <section class="abschnitt team" aria-labelledby="team-titel">
      <div class="container">
        <div class="abschnitt__kopf">
          <p class="vorzeile">${e(team.vorzeile)}</p>
          <h2 id="team-titel">${e(team.titel)}</h2>
        </div>
        <div class="team__grid">
          ${team.karten
            .map(
              (k) => `<article class="team__karte reveal" aria-labelledby="${e(k.id)}-titel">
            <span class="schwerpunkt__icon">${icon(k.icon)}</span>
            <h3 id="${e(k.id)}-titel">${e(k.titel)}</h3>
            <p>${e(k.text)}</p>
            ${mehrLink(k.link)}
          </article>`
            )
            .join("\n          ")}
        </div>
        <p class="team__leitung">${e(team.leitung)}</p>
      </div>
    </section>

    <!-- ============ GUT ZU WISSEN ============ -->
    <section class="abschnitt wissen" aria-labelledby="wissen-titel">
      <div class="container">
        <div class="abschnitt__kopf">
          <p class="vorzeile">${e(gut_zu_wissen.vorzeile)}</p>
          <h2 id="wissen-titel">${e(gut_zu_wissen.titel)}</h2>
        </div>
        <ul class="wissen__liste" role="list">
          ${gut_zu_wissen.karten
            .map(
              (k) => `<li class="wissen__karte reveal">
            <a href="${e(k.link.ziel)}">
              <span class="wissen__icon">${icon(k.icon)}</span>
              <h3>${e(k.titel)}</h3>
              <p>${e(k.text)}</p>
              <span class="link-mehr" aria-hidden="true">${e(k.link.text)}${icon("pfeil")}</span>
            </a>
          </li>`
            )
            .join("\n          ")}
        </ul>
      </div>
    </section>

    <!-- ============ KONTAKT ============ -->
    <section class="abschnitt kontakt" id="kontakt" aria-labelledby="kontakt-titel" tabindex="-1">
      <div class="container">
        <div class="abschnitt__kopf">
          <p class="vorzeile">${e(kontakt_abschnitt.vorzeile)}</p>
          <h2 id="kontakt-titel">${e(kontakt_abschnitt.titel)}</h2>
          <p class="abschnitt__einleitung">${e(kontakt_abschnitt.text)}</p>
        </div>
        ${kontaktKarten()}
      </div>
    </section>`;

const ausgabe = {
  "index.html": layout({ datei: "index.html", titel: seite.titel, beschreibung: seite.beschreibung, inhalt: startInhalt, startseite: true }),
};

// =====================================================================
// UNTERSEITEN
// =====================================================================
const S = seiten;

// Dienstleistungen
ausgabe[S.dienstleistungen.datei] = unterseite(
  S.dienstleistungen,
  `<ul class="dienste" role="list">
            ${leistungen.liste
              .map(
                (l) => `<li class="dienst" id="${e(l.anker)}" tabindex="-1">
              <span class="dienst__icon">${icon(l.icon)}</span>
              <div class="dienst__text">
                <h2>${e(l.titel)}</h2>
                <p>${e(l.text)}</p>
                ${punkteListe(l.punkte)}
                ${mehrLink(l.link)}
              </div>
            </li>`
              )
              .join("\n            ")}
          </ul>
          <p class="hinweisbox">${e(leistungen.kosten_hinweis)} <a href="${e(leistungen.kosten_link)}">${e(leistungen.kosten_link_text)}</a></p>
          <p class="abschlusssatz">${e(S.dienstleistungen.abschluss)}</p>`
);

// Textseiten
ausgabe[S.palliativpflege.datei] = unterseite(S.palliativpflege, bloecke(S.palliativpflege.bloecke));
ausgabe[S.demenz.datei] = unterseite(S.demenz, bloecke(S.demenz.bloecke));
ausgabe[S.qualitaet.datei] = unterseite(S.qualitaet, bloecke(S.qualitaet.bloecke));

ausgabe[S.team.datei] = unterseite(
  S.team,
  `${bloecke(S.team.bloecke)}
          <section class="textblock">
            <h2>${e(S.team.leitung_titel)}</h2>
            <p class="person"><strong>${e(kontakt.ansprechperson)}</strong><br>${e(kontakt.ansprechperson_funktion)}</p>
          </section>`
);

ausgabe[S.karriere.datei] = unterseite(S.karriere, bloecke(S.karriere.bloecke), {
  seitenleiste: `<div class="seitenkontakt">
            <p class="seitenkontakt__titel">Interessiert?</p>
            <p>Senden Sie uns Ihre vollständigen Bewerbungsunterlagen per E-Mail oder per Post.</p>
            <a class="btn btn--primary btn--block" href="mailto:${e(kontakt.email)}?subject=${encodeURIComponent(karriere.betreff)}">${icon("mail")} ${e(karriere.button)}</a>
            <p class="seitenkontakt__adresse"><strong>${e(marke.name)}</strong><br>${e(kontakt.strasse)}<br>${e(kontakt.plz_ort)}</p>
            <p class="seitenkontakt__ausserhalb">Fragen? ${tel(kontakt.telefon_link, kontakt.telefon)}</p>
          </div>`,
});

ausgabe[S.anordnung.datei] = unterseite(S.anordnung, bloecke(S.anordnung.bloecke), { seitenleiste: anordnungKarte() });

// Leitbild
ausgabe[S.leitbild.datei] = unterseite(
  S.leitbild,
  `<ol class="leitbild" role="list">
            ${S.leitbild.punkte
              .map(
                (p, i) => `<li class="leitbild__punkt">
              <span class="leitbild__nr" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2>${e(p.titel)}</h2>
                <p>${e(p.text)}</p>
              </div>
            </li>`
              )
              .join("\n            ")}
          </ol>
          <p class="abschlusssatz">«${e(ueber_uns.leitsatz)}»</p>`
);

// Kosten und Tarife
ausgabe[S.kosten.datei] = unterseite(
  S.kosten,
  `<div class="kosten__tabellen">
            ${tarifTabellen()}
            <p class="hinweisbox">${e(kosten.beteiligung)}</p>
          </div>`,
  { seitenleiste: anordnungKarte(), breit: true }
);

// Kontakt (ganze Breite)
ausgabe[S.kontakt.datei] = layout({
  datei: S.kontakt.datei,
  titel: `${S.kontakt.titel} – Spitex novacare Luzern`,
  beschreibung: S.kontakt.meta,
  inhalt: `    ${seitenkopf(S.kontakt)}

    <section class="abschnitt abschnitt--seite kontakt kontakt--seite" aria-label="Kontaktangaben">
      <div class="container">
        ${kontaktKarten()}
      </div>
    </section>`,
});

// ---------- Schreiben ----------
for (const [datei, html] of Object.entries(ausgabe)) {
  writeFileSync(new URL(`./${datei}`, import.meta.url), html);
}
console.log(`${Object.keys(ausgabe).length} Seiten erzeugt: ${Object.keys(ausgabe).join(", ")}`);
