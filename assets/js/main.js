// Spitex novacare – Navigation und dezentes Einblenden.
// Die Seite funktioniert auch ohne JavaScript vollständig.
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector(".header");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("mobilmenu");
  var hintergrund = document.querySelectorAll("main, footer");
  var desktop = window.matchMedia("(min-width: 900px)");

  // ---------- Mobiles Menü ----------
  function istOffen() {
    return toggle && toggle.getAttribute("aria-expanded") === "true";
  }

  function setOffen(offen, fokusZurueck) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(offen));
    toggle.querySelector(".visually-hidden").textContent = offen ? "Menü schliessen" : "Menü";
    root.classList.toggle("menu-offen", offen);
    // Inhalt hinter dem Menü für Tastatur und Screenreader sperren
    hintergrund.forEach(function (el) { el.inert = offen; });
    if (offen) {
      var erster = menu.querySelector("a");
      if (erster) erster.focus({ preventScroll: true });
    } else if (fokusZurueck) {
      toggle.focus();
    }
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () { setOffen(!istOffen()); });

    // Nach Klick auf einen Link schliessen (Sprunglinks und Telefon)
    menu.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) setOffen(false);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && istOffen()) setOffen(false, true);
    });

    // Beim Wechsel auf Desktop-Breite zurücksetzen
    desktop.addEventListener("change", function () { if (istOffen()) setOffen(false); });
  }

  // ---------- Aufklappmenüs (Desktop) ----------
  var gruppen = Array.prototype.slice.call(document.querySelectorAll(".nav__gruppe"));
  var kannHover = window.matchMedia("(hover: hover) and (pointer: fine)");

  function setGruppe(gruppe, offen) {
    var knopf = gruppe.querySelector(".nav__gruppe-knopf");
    knopf.setAttribute("aria-expanded", String(offen));
    if (offen) gruppen.forEach(function (g) { if (g !== gruppe) setGruppe(g, false); });
  }
  function alleSchliessen() { gruppen.forEach(function (g) { setGruppe(g, false); }); }

  gruppen.forEach(function (gruppe) {
    var knopf = gruppe.querySelector(".nav__gruppe-knopf");
    var timer;

    knopf.addEventListener("click", function () {
      setGruppe(gruppe, knopf.getAttribute("aria-expanded") !== "true");
    });

    // Mit der Maus: beim Überfahren öffnen, beim Verlassen kurz verzögert schliessen
    gruppe.addEventListener("mouseenter", function () {
      if (!kannHover.matches) return;
      clearTimeout(timer);
      setGruppe(gruppe, true);
    });
    gruppe.addEventListener("mouseleave", function () {
      if (!kannHover.matches) return;
      timer = setTimeout(function () { setGruppe(gruppe, false); }, 180);
    });

    // Mit der Tastatur: schliessen, sobald der Fokus die Gruppe verlässt
    gruppe.addEventListener("focusout", function (ev) {
      if (!gruppe.contains(ev.relatedTarget)) setGruppe(gruppe, false);
    });

    gruppe.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && knopf.getAttribute("aria-expanded") === "true") {
        setGruppe(gruppe, false);
        knopf.focus();
      }
    });

    // Nach Auswahl eines Unterpunkts schliessen
    gruppe.querySelector(".nav__dropdown").addEventListener("click", function (ev) {
      if (ev.target.closest("a")) setGruppe(gruppe, false);
    });
  });

  document.addEventListener("click", function (ev) {
    if (!ev.target.closest(".nav__gruppe")) alleSchliessen();
  });

  // ---------- Header-Schatten beim Scrollen und aktueller Abschnitt ----------
  var navZiele = [];
  document.querySelectorAll('.nav__link[href^="#"]').forEach(function (link) {
    var abschnitt = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (abschnitt) navZiele.push({ link: link, abschnitt: abschnitt });
  });
  var aktiverAbschnitt = null;
  var geplant = false;

  function aktualisiere() {
    geplant = false;
    if (!header) return;
    header.classList.toggle("ist-gescrollt", window.scrollY > 8);

    var grenze = header.getBoundingClientRect().bottom + 24;
    var neu = null;
    var naechstePosition = -Infinity;
    navZiele.forEach(function (ziel) {
      var position = ziel.abschnitt.getBoundingClientRect().top;
      if (position <= grenze && position > naechstePosition) {
        neu = ziel.abschnitt;
        naechstePosition = position;
      }
    });

    if (neu === aktiverAbschnitt) return;
    aktiverAbschnitt = neu;
    navZiele.forEach(function (ziel) {
      if (ziel.abschnitt === neu) ziel.link.setAttribute("aria-current", "location");
      else ziel.link.removeAttribute("aria-current");
    });
  }

  function planeAktualisierung() {
    if (geplant) return;
    geplant = true;
    window.requestAnimationFrame(aktualisiere);
  }

  window.addEventListener("scroll", planeAktualisierung, { passive: true });
  window.addEventListener("resize", planeAktualisierung);
  window.addEventListener("pageshow", planeAktualisierung);
  aktualisiere();

  // ---------- Dezentes Einblenden ausgewählter Abschnitte ----------
  var elemente = document.querySelectorAll(".reveal");
  var ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (ruhig || !("IntersectionObserver" in window)) {
    elemente.forEach(function (el) { el.classList.add("ist-sichtbar"); });
    return;
  }

  var beobachter = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (eintrag) {
      if (eintrag.isIntersecting) {
        eintrag.target.classList.add("ist-sichtbar");
        beobachter.unobserve(eintrag.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });

  elemente.forEach(function (el, i) {
    // leichte Staffelung innerhalb der Leistungsliste
    if (el.classList.contains("leistung")) el.style.transitionDelay = (i % 3) * 70 + "ms";
    beobachter.observe(el);
  });
})();
