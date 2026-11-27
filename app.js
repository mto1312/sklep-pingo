(function () {
  "use strict";
  var C = window.PINGO || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = new Intl.NumberFormat("pl-PL", { style: "currency", currency: C.waluta || "PLN" });
  var money = function (v) { return fmt.format(v); };
  var params = new URLSearchParams(location.search);

  /* ---------- teksty z configu ---------- */
  var d = C.dostawa || {};
  $$(".js-dostawa-czas").forEach(function (el) { if (d.czas) el.textContent = d.czas; });
  if (d.darmowa === false) {
    $$(".js-dostawa-tytul").forEach(function (el) { el.textContent = "Szybka wysyłka"; });
    var tb = $("#tb-dostawa"); if (tb) tb.textContent = "Szybka wysyłka";
  }
  if (C.kontakt && C.kontakt.adres) {
    $$(".js-adres").forEach(function (el) { el.textContent = C.kontakt.adres; });
  }
  if (C.kontakt && C.kontakt.email) {
    $$(".js-email").forEach(function (a) { a.href = "mailto:" + C.kontakt.email; a.textContent = C.kontakt.email; });
  }
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- przewidywana data dostawy (dni robocze z configu, np. "5–9") ---------- */
  var etaEl = $("#eta-range");
  var m = (d.czas || "").match(/(\d+)\D+(\d+)/);
  if (etaEl && m) {
    var addWork = function (n) {
      var t = new Date(); t.setHours(12);
      while (n > 0) { t.setDate(t.getDate() + 1); var w = t.getDay(); if (w !== 0 && w !== 6) n--; }
      return t;
    };
    var f = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long" });
    var a1 = addWork(+m[1]), a2 = addWork(+m[2]);
    etaEl.textContent = "między " + (a1.getMonth() === a2.getMonth() ? a1.getDate() : f.format(a1)) + " a " + f.format(a2);
  }

  /* ---------- kolory: osobny wybór dla każdego alarmu w zestawie ---------- */
  var KOL = C.kolory || [];
  var picks = [];
  try { picks = JSON.parse(sessionStorage.getItem("pingo-kolory") || "[]"); } catch (e) { picks = []; }
  if (!Array.isArray(picks)) picks = [];
  var kolor = function (id) { return KOL.filter(function (k) { return k.id === id; })[0] || KOL[0]; };
  picks = picks.filter(function (id) { return KOL.some(function (k) { return k.id === id; }); });
  function goToColor(id) { setGallery(id); }
  function colorSummary() { return picks.map(function (id) { return kolor(id).nazwa.toLowerCase(); }).join(", "); }
  function renderColors(n) {
    var box = $("#colors"); if (!box || !KOL.length) return;
    picks = picks.slice(0, n);
    while (picks.length < n) picks.push(KOL[picks.length % KOL.length].id);
    try { sessionStorage.setItem("pingo-kolory", JSON.stringify(picks)); } catch (e) {}
    box.innerHTML = "";
    picks.forEach(function (cur, idx) {
      var row = document.createElement("div"); row.className = "c-row";
      var head = document.createElement("div"); head.className = "c-head";
      head.appendChild(document.createTextNode(n > 1 ? "Alarm " + (idx + 1) + ": " : "Kolor: "));
      var b = document.createElement("b"); b.textContent = kolor(cur).nazwa; head.appendChild(b);
      var sw = document.createElement("div"); sw.className = "swatches"; sw.setAttribute("role", "radiogroup");
      sw.setAttribute("aria-label", n > 1 ? "Kolor alarmu " + (idx + 1) : "Kolor");
      KOL.forEach(function (k) {
        var btn = document.createElement("button");
        btn.type = "button"; btn.className = "sw"; btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", k.id === cur ? "true" : "false");
        btn.setAttribute("aria-label", k.nazwa); btn.title = k.nazwa;
        var i = document.createElement("i"); i.style.background = k.hex; btn.appendChild(i);
        btn.addEventListener("click", function () {
          picks[idx] = k.id;
          $$(".sw", sw).forEach(function (o) { o.setAttribute("aria-checked", o === btn ? "true" : "false"); });
          b.textContent = k.nazwa;
          try { sessionStorage.setItem("pingo-kolory", JSON.stringify(picks)); } catch (e) {}
          updateSticky();
          goToColor(k.id);
        });
        sw.appendChild(btn);
      });
      row.appendChild(head); row.appendChild(sw); box.appendChild(row);
    });
  }
  function updateSticky() {
    if (!selected) return;
    $("#sticky-name").textContent = selected.nazwa + (KOL.length ? " · " + colorSummary() : "");
  }

  /* ---------- zestawy ---------- */
  var zestawy = C.zestawy || [];
  var box = $("#bundles");
  var selected = null;
  var saved = null;
  try { saved = sessionStorage.getItem("pingo-zestaw"); } catch (e) {}

  function sztuk(z) { return parseInt(z.id, 10) || 1; }
  function stara(z) { var s = sztuk(z) * (C.cenaZaSztuke || z.cena); return s > z.cena ? s : 0; }

  if (box) {
    zestawy.forEach(function (z, i) {
      var old = stara(z);
      var lab = document.createElement("label");
      lab.className = "bundle";
      lab.innerHTML =
        '<input type="radio" name="zestaw" value="' + z.id + '">' +
        '<span class="radio" aria-hidden="true"></span>' +
        '<span class="b-main"><span class="b-name"></span><span class="b-desc"></span>' +
        (sztuk(z) > 1 ? '<span class="b-unit">' + money(z.cena / sztuk(z)) + " / szt.</span>" : "") +
        "</span>" +
        '<span class="b-price"><b>' + money(z.cena) + "</b>" + (old ? "<s>" + money(old) + "</s>" : "") + "</span>" +
        (z.odznaka ? '<span class="b-badge' + (i === zestawy.length - 1 ? " best" : "") + '"></span>' : "");
      lab.querySelector(".b-name").textContent = z.nazwa;
      lab.querySelector(".b-desc").textContent = z.opis || "";
      if (z.odznaka) lab.querySelector(".b-badge").textContent = z.odznaka;
      var inp = lab.querySelector("input");
      inp.addEventListener("change", function () { select(z); });
      box.appendChild(lab);
    });
    var start = zestawy.filter(function (z) { return z.id === saved; })[0] ||
                zestawy.filter(function (z) { return z.domyslny; })[0] || zestawy[0];
    if (start) select(start);
  }

  function select(z) {
    selected = z;
    try { sessionStorage.setItem("pingo-zestaw", z.id); } catch (e) {}
    $$(".bundle").forEach(function (l) {
      var inp = l.querySelector("input");
      inp.checked = inp.value === z.id;
      l.classList.toggle("is-checked", inp.checked);
    });
    var old = stara(z);
    $("#price").textContent = money(z.cena);
    $("#price-old").textContent = old ? money(old) : "";
    $("#save-pill").textContent = old ? "Oszczędzasz " + money(old - z.cena) : "";
    $("#sticky-price").textContent = money(z.cena);
    renderColors(sztuk(z));
    updateSticky();
  }

  /* ---------- zakup → Stripe Payment Link ---------- */
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 3500);
  }
  function buy() {
    if (!selected) return;
    if (!selected.stripeLink) {
      toast("Płatność jest chwilowo niedostępna. Napisz do nas, przyjmiemy zamówienie mailowo.");
      return;
    }
    // link z kolorami w nazwie produktu (kolory posortowane wg kolejności z config.kolory)
    var order = KOL.map(function (k) { return k.id; });
    var klucz = sztuk(selected) + ":" + picks.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); }).join("-");
    var link = (picks.length === sztuk(selected) && C.kolorLinki && C.kolorLinki[klucz]) || selected.stripeLink;
    var url = new URL(link);
    var promo = params.get("promo") || params.get("kod");
    if (promo) url.searchParams.set("prefilled_promo_code", promo);
    // kolory trafiają do Stripe jako "client_reference_id", np. PINGO-2szt-niebieski-rozowy
    if (picks.length) url.searchParams.set("client_reference_id", ("PINGO-" + sztuk(selected) + "szt-" + picks.join("-")).slice(0, 200));
    if (window.pingoTrack) window.pingoTrack("begin_checkout", { value: selected.cena, items: sztuk(selected) });
    var btns = [$("#buy"), $("#sticky-btn")];
    btns.forEach(function (b) { if (b) { b.disabled = true; b.style.opacity = ".75"; } });
    setTimeout(function () { btns.forEach(function (b) { if (b) { b.disabled = false; b.style.opacity = ""; } }); }, 4000);
    location.href = url.toString();
  }
  $("#buy").addEventListener("click", buy);
  $("#sticky-btn").addEventListener("click", buy);

  /* ---------- sticky pasek: pokaż, gdy główny przycisk zniknie z ekranu ---------- */
  var sticky = $("#sticky"), mainBtn = $("#buy"), stBtn = $("#sticky-btn");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      var e = es[0];
      var show = !e.isIntersecting && e.boundingClientRect.top < 0;
      sticky.classList.toggle("show", show);
      sticky.setAttribute("aria-hidden", show ? "false" : "true");
      stBtn.tabIndex = show ? 0 : -1;
    }, { threshold: 0 }).observe(mainBtn);
  }

  /* ---------- galeria: tylko zdjęcia wybranego koloru ---------- */
  function setActive(idx) {
    $$("#dots i").forEach(function (el, k) { el.classList.toggle("on", k === idx); });
    $$("#thumbs .thumb").forEach(function (el, k) { el.classList.toggle("is-active", k === idx); });
  }
  function setGallery(id, force) {
    var sl = $("#slides"), dots = $("#dots"), th = $("#thumbs");
    if (!sl || !dots) return;
    var k = kolor(id);
    if (k && (force || sl.dataset.kolor !== k.id)) {
      sl.dataset.kolor = k.id;
      var alt = "Alarm PINGO, kolor " + k.nazwa.toLowerCase();
      sl.innerHTML = (k.zdjecia || []).map(function (src, n) {
        return '<figure class="slide"><img src="' + src + '" alt="' + alt + '" width="900" height="900" decoding="async"' + (n ? ' loading="lazy"' : "") + "></figure>";
      }).join("");
      if (th) th.innerHTML = (k.zdjecia || []).map(function (src, n) {
        return '<button class="thumb" data-i="' + n + '" aria-label="Zdjęcie ' + (n + 1) + '"><img src="' + src + '" alt="" width="64" height="64"></button>';
      }).join("");
    }
    dots.innerHTML = "";
    $$(".slide", sl).forEach(function () { dots.appendChild(document.createElement("i")); });
    var jedno = dots.children.length < 2;
    dots.hidden = jedno; if (th) th.hidden = jedno;
    sl.scrollLeft = 0;
    setActive(0);
  }
  (function () {
    var sl = $("#slides"), th = $("#thumbs");
    if (!sl) return;
    setGallery(picks[0] || "niebieski", false);
    var ticking = false;
    sl.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; setActive(Math.round(sl.scrollLeft / sl.clientWidth)); });
    }, { passive: true });
    if (th) th.addEventListener("click", function (e) {
      var t = e.target.closest(".thumb"); if (!t) return;
      sl.scrollTo({ left: +t.dataset.i * sl.clientWidth, behavior: "smooth" });
    });
  })();

  /* ---------- wczytaj z wyprzedzeniem pierwsze zdjęcie każdego koloru (bez pustego mignięcia) ---------- */
  window.addEventListener("load", function () {
    setTimeout(function () {
      KOL.forEach(function (k) { if (k.zdjecia && k.zdjecia[0]) { var im = new Image(); im.src = k.zdjecia[0]; } });
    }, 800);
  });

  /* ---------- opinie (tylko prawdziwe, z configu) ---------- */
  var op = C.opinie || [];
  if (op.length) {
    var wrap = $("#reviews");
    op.forEach(function (o) {
      var el = document.createElement("article"); el.className = "review";
      el.innerHTML = '<div class="stars"></div><p></p><b></b>';
      el.querySelector(".stars").textContent = "★★★★★".slice(0, o.gwiazdki || 5);
      el.querySelector("p").textContent = "„" + o.tekst + "”";
      el.querySelector("b").textContent = "— " + o.autor;
      wrap.appendChild(el);
    });
    $("#opinie").hidden = false;
  }

  /* ---------- statystyki (GA4 / Meta) — ładowane w tracking.js po zgodzie ---------- */
  if (window.pingoTrack && selected) window.pingoTrack("view_item", { value: selected.cena, items: sztuk(selected) });
})();
