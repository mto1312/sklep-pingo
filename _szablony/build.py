# Generuje podstrony z jednego szablonu. Uruchom: python _szablony/build.py
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
HEAD = '''<!doctype html>
<html lang="pl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title} | PINGO</title><meta name="robots" content="{robots}">
<meta name="theme-color" content="#2C74D6"><link rel="icon" href="img/apple-touch-icon.png">
<link rel="stylesheet" href="styles.css"><script src="config.js"></script></head>
<body style="padding-bottom:0">
<header class="header"><div class="wrap header-in">
<a href="./" class="logo" aria-label="PINGO – strona główna"><img src="img/logo-napis.webp" alt="PINGO" width="120" height="32"></a>
<a href="./#kup" class="header-cta" style="display:inline-block">Sklep</a></div></header>
<main class="wrap wrap-narrow {cls}">
'''
FOOT = '''</main>
<div class="cookie" id="cookie" hidden>
  <p>Używamy cookies do statystyk i reklam. <a href="prywatnosc.html">Więcej</a></p>
  <div><button class="btn btn-ghost" id="ck-no" type="button">Tylko niezbędne</button><button class="btn btn-primary" id="ck-yes" type="button">Akceptuję</button></div>
</div>
<script src="tracking.js"></script>
<footer class="footer"><div class="wrap"><nav class="footer-nav">
<a href="./">Sklep</a><a href="kontakt.html">Kontakt</a><a href="zwroty.html">Zwroty i reklamacje</a><a href="regulamin.html">Regulamin</a><a href="prywatnosc.html">Polityka prywatności</a>
</nav><p class="copy">© PINGO</p></div></footer>
<script>(function(){var C=window.PINGO||{};document.querySelectorAll('.js-email').forEach(function(a){if(C.kontakt&&C.kontakt.email){a.href='mailto:'+C.kontakt.email;a.textContent=C.kontakt.email;}});document.querySelectorAll('.js-adres').forEach(function(e){if(C.kontakt&&C.kontakt.adres){e.textContent=C.kontakt.adres;e.classList.remove('todo');}});document.querySelectorAll('.js-dostawa-czas').forEach(function(e){if(C.dostawa&&C.dostawa.czas)e.textContent=C.dostawa.czas;});})();</script>
</body></html>
'''
for src in sorted((root / '_szablony').glob('*.part.html')):
    lines = src.read_text(encoding='utf-8').split('\n', 1)
    meta = dict(kv.split('=', 1) for kv in lines[0].strip('<!- >').split('|'))
    out = HEAD.format(title=meta['title'], robots=meta.get('robots', 'index,follow'), cls=meta.get('cls', 'legal')) + lines[1] + FOOT
    (root / src.name.replace('.part', '')).write_text(out, encoding='utf-8')
    print('ok', src.name)
