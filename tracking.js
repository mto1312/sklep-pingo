/* PINGO — Google Analytics 4 + Meta Pixel.
   Ładują się dopiero po kliknięciu „Akceptuję” w okienku cookies (RODO).
   Użycie: window.pingoTrack("begin_checkout", { value: 149, items: 2 }) */
(function () {
  "use strict";
  var C = window.PINGO || {};
  var CUR = C.waluta || "PLN";
  var KEY = "pingo-cookies";
  var loaded = false;
  var queue = [];

  function consent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function addScript(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }

  /* Google Consent Mode v2: tag GA ładuje się od razu, ale bez zgody działa bez cookies
     (anonimowe sygnały, z których GA modeluje ruch). Po „OK” dostaje pełną zgodę. */
  var gaReady = false;
  function startGA(granted) {
    if (gaReady || !C.googleAnalyticsId) return;
    gaReady = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var st = granted ? "granted" : "denied";
    window.gtag("consent", "default", { analytics_storage: st, ad_storage: st, ad_user_data: st, ad_personalization: st, wait_for_update: 500 });
    window.gtag("js", new Date());
    var gid = C.googleAnalyticsId;
    if (/^GTM-/i.test(gid)) {
      window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      addScript("https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(gid));
    } else {
      window.gtag("config", gid);
      addScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gid));
    }
  }

  function load() {
    if (loaded) return;
    loaded = true;
    startGA(true);
    if (window.gtag) window.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted" });
    if (C.metaPixelId) {
      /* eslint-disable */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      window.fbq("init", C.metaPixelId);
      window.fbq("track", "PageView");
    }
    queue.splice(0).forEach(function (a) { send(a[0], a[1], a[2]); });
  }

  var META = { view_item: "ViewContent", begin_checkout: "InitiateCheckout", purchase: "Purchase" };

  function send(name, d, gaSent) {
    d = d || {};
    var item = { item_id: "pingo-" + (d.items || 1), item_name: "PINGO – " + (d.items || 1) + " szt.", price: d.value || 0, quantity: 1 };
    if (window.gtag && !gaSent) {
      var p = { currency: CUR, value: d.value || 0, items: [item] };
      if (d.transaction_id) p.transaction_id = d.transaction_id;
      window.gtag("event", name, p);
    }
    if (window.fbq && META[name]) {
      window.fbq("track", META[name], { currency: CUR, value: d.value || 0, num_items: d.items || 1, content_name: "PINGO" },
        d.transaction_id ? { eventID: d.transaction_id } : undefined);
    }
  }

  window.pingoTrack = function (name, d) {
    if (loaded) send(name, d);
    else {
      if (gaReady) send(name, d); /* GA bez cookies; Meta czeka na zgodę */
      if (consent() !== "no") queue.push([name, d, gaReady]);
    }
  };

  function init() {
    if (!C.googleAnalyticsId && !C.metaPixelId) return;
    var c = consent();
    if (c === "yes") return load();
    startGA(false);
    if (c === "no") return;
    var ck = document.getElementById("cookie");
    if (!ck) return;
    setTimeout(function () { ck.hidden = false; }, 1200);
    document.getElementById("ck-yes").onclick = function () { setConsent("yes"); ck.hidden = true; load(); };
    document.getElementById("ck-no").onclick = function () { setConsent("no"); ck.hidden = true; queue.length = 0; };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
