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
    $("#sticky-name").textContent = z.nazwa;
    $("#sticky-price").textContent = money(z.cena);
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
      toast("Płatności są w trakcie konfiguracji – wpisz link Stripe w config.js");
      return;
    }
    var url = new URL(selected.stripeLink);
    var promo = params.get("promo") || params.get("kod");
    if (promo) url.searchParams.set("prefilled_promo_code", promo);
    if (window.fbq) window.fbq("track", "InitiateCheckout", { value: selected.cena, currency: C.waluta || "PLN", num_items: sztuk(selected) });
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
      var show = !e.isIntersecting;
      sticky.classList.toggle("show", show);
      sticky.setAttribute("aria-hidden", show ? "false" : "true");
      stBtn.tabIndex = show ? 0 : -1;
    }, { threshold: 0 }).observe(mainBtn);
  }

  /* ---------- galeria: swipe + kropki + miniatury ---------- */
  var slides = $("#slides"), dots = $("#dots"), thumbs = $$(".thumb");
  if (slides && dots) {
    var n = $$(".slide", slides).length;
    for (var i = 0; i < n; i++) dots.appendChild(document.createElement("i"));
    var setActive = function (idx) {
      $$("i", dots).forEach(function (el, k) { el.classList.toggle("on", k === idx); });
      thumbs.forEach(function (el, k) { el.classList.toggle("is-active", k === idx); });
    };
    setActive(0);
    var raf;
    slides.addEventListener("scroll", function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { setActive(Math.round(slides.scrollLeft / slides.clientWidth)); });
    }, { passive: true });
    thumbs.forEach(function (t) {
      t.addEventListener("click", function () {
        var k = +t.dataset.i; slides.scrollTo({ left: k * slides.clientWidth, behavior: "smooth" }); setActive(k);
      });
    });
  }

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

  /* ---------- cookies + Meta Pixel (tylko po zgodzie) ---------- */
  var ck = $("#cookie");
  function loadPixel() {
    if (!C.metaPixelId || window.fbq) return;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", C.metaPixelId); window.fbq("track", "PageView"); window.fbq("track", "ViewContent", { content_name: "PINGO", currency: C.waluta || "PLN", value: selected ? selected.cena : 0 });
  }
  var consent = null;
  try { consent = localStorage.getItem("pingo-cookies"); } catch (e) {}
  if (C.metaPixelId) {
    if (consent === "yes") loadPixel();
    else if (!consent && ck) {
      setTimeout(function () { ck.hidden = false; }, 1500);
      $("#ck-yes").onclick = function () { try { localStorage.setItem("pingo-cookies", "yes"); } catch (e) {} ck.hidden = true; loadPixel(); };
      $("#ck-no").onclick = function () { try { localStorage.setItem("pingo-cookies", "no"); } catch (e) {} ck.hidden = true; };
    }
  }
})();
