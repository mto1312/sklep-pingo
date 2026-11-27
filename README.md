# Sklep PINGO

Jednoproduktowy sklep dropshippingowy pod alarm osobisty PINGO.
Czysty HTML/CSS/JS — bez serwera, bez bazy, bez abonamentu.

**Koszt stały: 0 zł/mies.**
- Hosting: GitHub Pages (za darmo)
- Płatności: Stripe Payment Links (płacisz tylko prowizję od transakcji, ok. 1,5% + 1 zł za kartę z EOG; BLIK/P24 mają swoje stawki — sprawdź stripe.com/pl/pricing)
- Opcjonalnie domena: ~10–60 zł/rok

## Struktura

| Plik | Co robi |
|---|---|
| `config.js` | **Jedyny plik do edycji na co dzień**: ceny, linki Stripe, czas dostawy, e-mail, opinie, Meta Pixel |
| `index.html` | Strona produktu |
| `styles.css` / `app.js` | Wygląd i logika (wybór zestawu, galeria, pasek „Kup teraz” na mobile) |
| `_szablony/*.part.html` | Treść podstron (regulamin, zwroty, kontakt, prywatność, podziękowanie). Po edycji: `python _szablony/build.py` |
| `img/` | Zdjęcia zoptymalizowane do WebP |
| `materialy/` | Oryginały (nie są potrzebne na stronie) |

## Krok 1 — Stripe (ok. 15 min)

1. Załóż konto na stripe.com i dokończ weryfikację firmy.
2. **Ustawienia → Metody płatności**: włącz **BLIK** i **Przelewy24** (w Polsce to podstawa), Apple Pay, Google Pay.
3. **Katalog produktów** → dodaj 3 produkty (lub 1 produkt z 3 cenami): `PINGO 1 alarm` 119 zł, `PINGO 2 alarmy` 189 zł, `PINGO 3 alarmy` 219 zł.
4. **Payment Links → Nowy** dla każdego zestawu. W ustawieniach linku:
   - ✅ Zbieraj adres klienta → *Adres dostawy*, kraje: Polska
   - ✅ Wymagaj numeru telefonu (kurier go potrzebuje)
   - ✅ Zezwalaj na kody promocyjne (jeśli chcesz kody dla influencerów)
   - **Po płatności** → *Nie pokazuj strony potwierdzenia, przekieruj klientów na swoją stronę* → `https://TWOJ-LOGIN.github.io/sklep-pingo/dziekujemy.html`
5. Skopiuj 3 linki `https://buy.stripe.com/...` do `config.js` w pola `stripeLink`.
6. **Ustawienia → E-maile klientów**: włącz wysyłanie potwierdzeń płatności.

Zamówienia widzisz w Stripe → Płatności (z adresem dostawy) i stamtąd przekazujesz je dostawcy.
Kody rabatowe: link `https://twojsklep/?promo=KOD` automatycznie wpisze kod w Stripe.

## Krok 2 — GitHub Pages

```powershell
gh repo create sklep-pingo --public --source . --push
gh api -X POST repos/{owner}/sklep-pingo/pages -f "source[branch]=main" -f "source[path]=/"
```

Po ~1 minucie sklep działa pod `https://TWOJ-LOGIN.github.io/sklep-pingo/`.
Każda zmiana: `git add -A; git commit -m "zmiana"; git push` — strona aktualizuje się sama.

**Własna domena:** w repo → Settings → Pages → Custom domain, u rejestratora ustaw rekord CNAME na `TWOJ-LOGIN.github.io`. Pamiętaj wtedy zmienić adres przekierowania w Payment Linkach.

## Przed startem — checklista

- [ ] 3 linki Stripe w `config.js`
- [ ] Uczciwy czas dostawy od dostawcy w `config.js` → `dostawa.czas`
- [ ] E-mail kontaktowy w `config.js`
- [ ] Uzupełnione pola `[UZUPEŁNIJ]` w `_szablony/*.part.html` (dane firmy, adres zwrotów) + `python _szablony/build.py`
- [ ] Regulamin sprawdzony przez prawnika / generator
- [ ] Testowy zakup w trybie testowym Stripe (karta 4242 4242 4242 4242)
- [ ] Więcej zdjęć produktu wrzucone do `img/` i dodane do galerii w `index.html`

## Zasady, których pilnuj (UOKiK)

- Opinie w `config.js` → tylko prawdziwe, od realnych klientów.
- Przekreślona cena pokazuje sumę cen pojedynczych sztuk (np. 2 × 119 zł), a nie wymyśloną „cenę sprzed promocji”. Jeśli kiedyś zrobisz promocję z obniżką ceny, musisz pokazać najniższą cenę z 30 dni przed obniżką (dyrektywa Omnibus).
- Nie dodawaj fałszywych liczników („zostały 3 sztuki”, odliczania do końca promocji, której nie ma).
