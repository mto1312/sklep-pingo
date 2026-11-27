/* =========================================================
   PINGO — KONFIGURACJA SKLEPU
   To jedyny plik, który musisz edytować, żeby zmienić ceny,
   linki do płatności Stripe i dane kontaktowe.
   ========================================================= */
window.PINGO = {
  waluta: "PLN",

  /* Zestawy. "stripeLink" = link z Stripe → Payment Links (https://buy.stripe.com/...).
     Dopóki link jest pusty, przycisk "Kup teraz" pokaże informację, że płatności są w konfiguracji. */
  zestawy: [
    {
      id: "1",
      nazwa: "1 alarm",
      opis: "Dla jednego dziecka",
      cena: 89,
      stripeLink: "https://buy.stripe.com/fZu3cu0CV7sI0iu0Wn4c802",
    },
    {
      id: "2",
      nazwa: "2 alarmy",
      opis: "Dla rodzeństwa albo jeden na prezent",
      cena: 149,
      odznaka: "Najczęściej wybierany",
      stripeLink: "https://buy.stripe.com/3cIbJ071j7sI0iu48z4c800",
      domyslny: true,
    },
    {
      id: "3",
      nazwa: "3 alarmy",
      opis: "Najtaniej za sztukę, dla całej rodziny",
      cena: 199,
      odznaka: "Najlepsza oferta",
      stripeLink: "https://buy.stripe.com/fZu00ifxPfZe3uG7kL4c801",
    },
  ],

  /* Cena jednej sztuki — z niej liczona jest oszczędność zestawów ("oszczędzasz X zł"). */
  cenaZaSztuke: 89,

  /* Linki Stripe dla każdego zestawu kolorów (klucz: liczba sztuk : kolory w kolejności z listy "kolory").
     Dzięki nim w Stripe przy zamówieniu widać nazwę produktu z kolorami. */
  kolorLinki: {
    "1:niebieski": "https://buy.stripe.com/cNi7sKclDaEU1my7kL4c803",
    "1:rozowy": "https://buy.stripe.com/aFa7sKbhz3csghscF54c804",
    "1:fioletowy": "https://buy.stripe.com/28EeVc1GZ4gwc1c9sT4c805",
    "1:zielony": "https://buy.stripe.com/14A7sK3P7fZec1c48z4c806",
    "1:bialy": "https://buy.stripe.com/00w4gy3P77sId5geNd4c807",
    "1:szary": "https://buy.stripe.com/eVq6oG71j3csfdo9sT4c808",
    "2:niebieski-niebieski": "https://buy.stripe.com/4gMcN4adv4gw2qCdJ94c809",
    "2:niebieski-rozowy": "https://buy.stripe.com/cNifZggBTbIY3uGawX4c80a",
    "2:niebieski-fioletowy": "https://buy.stripe.com/fZu4gy5Xf5kA9T49sT4c80b",
    "2:niebieski-zielony": "https://buy.stripe.com/aFa9ASbhzaEU5COgVl4c80c",
    "2:niebieski-bialy": "https://buy.stripe.com/4gMbJ085n00gc1cfRh4c80d",
    "2:niebieski-szary": "https://buy.stripe.com/fZufZg4Tb4gwfdo48z4c80e",
    "2:rozowy-rozowy": "https://buy.stripe.com/9B69AS85n00gaX80Wn4c80f",
    "2:rozowy-fioletowy": "https://buy.stripe.com/dRm00i85nbIY6GS6gH4c80g",
    "2:rozowy-zielony": "https://buy.stripe.com/00weVcclD7sIc1cawX4c80h",
    "2:rozowy-bialy": "https://buy.stripe.com/bJe3cu4Tb3cs9T4bB14c80i",
    "2:rozowy-szary": "https://buy.stripe.com/8x26oG85n7sIe9k6gH4c80j",
    "2:fioletowy-fioletowy": "https://buy.stripe.com/14A7sK4Tb28oe9k5cD4c80k",
    "2:fioletowy-zielony": "https://buy.stripe.com/cNifZg99rbIY1myeNd4c80l",
    "2:fioletowy-bialy": "https://buy.stripe.com/00w9AS5XfcN2e9keNd4c80m",
    "2:fioletowy-szary": "https://buy.stripe.com/bJedR81GZcN28P0dJ94c80n",
    "2:zielony-zielony": "https://buy.stripe.com/dRm7sKclD14ke9k5cD4c80o",
    "2:zielony-bialy": "https://buy.stripe.com/eVq6oGbhz6oEaX8fRh4c80p",
    "2:zielony-szary": "https://buy.stripe.com/28E00iclD00gghs0Wn4c80q",
    "2:bialy-bialy": "https://buy.stripe.com/cNi14mdpH14ke9k48z4c80r",
    "2:bialy-szary": "https://buy.stripe.com/7sY7sK4Tb14k3uG9sT4c80s",
    "2:szary-szary": "https://buy.stripe.com/fZucN42L3fZe6GSdJ94c80t",
    "3:niebieski-niebieski-niebieski": "https://buy.stripe.com/14AdR8etLcN27KW48z4c80u",
    "3:niebieski-niebieski-rozowy": "https://buy.stripe.com/bJe4gyclD28oaX8eNd4c80v",
    "3:niebieski-niebieski-fioletowy": "https://buy.stripe.com/bJebJ0dpH5kAghs6gH4c80w",
    "3:niebieski-niebieski-zielony": "https://buy.stripe.com/5kQfZg2L33csfdo9sT4c80x",
    "3:niebieski-niebieski-bialy": "https://buy.stripe.com/14AdR885neVa4yKcF54c80y",
    "3:niebieski-niebieski-szary": "https://buy.stripe.com/6oUcN42L38wMfdo20r4c80z",
    "3:niebieski-rozowy-rozowy": "https://buy.stripe.com/8x25kCbhz3cse9k5cD4c80A",
    "3:niebieski-rozowy-fioletowy": "https://buy.stripe.com/fZu7sKclD8wM2qC48z4c80B",
    "3:niebieski-rozowy-zielony": "https://buy.stripe.com/28E14m3P700gc1cbB14c80C",
    "3:niebieski-rozowy-bialy": "https://buy.stripe.com/bJe28q5XffZe5CO34v4c80D",
    "3:niebieski-rozowy-szary": "https://buy.stripe.com/00w14m5Xf14k9T4fRh4c80E",
    "3:niebieski-fioletowy-fioletowy": "https://buy.stripe.com/7sY9AS71j9AQ0iugVl4c80F",
    "3:niebieski-fioletowy-zielony": "https://buy.stripe.com/aFafZgdpH9AQghsdJ94c80G",
    "3:niebieski-fioletowy-bialy": "https://buy.stripe.com/aFadR8etL14kaX8awX4c80H",
    "3:niebieski-fioletowy-szary": "https://buy.stripe.com/7sY00i0CVaEUe9k6gH4c80I",
    "3:niebieski-zielony-zielony": "https://buy.stripe.com/5kQ00ibhzaEUd5ggVl4c80J",
    "3:niebieski-zielony-bialy": "https://buy.stripe.com/aFacN42L3dR61myeNd4c80K",
    "3:niebieski-zielony-szary": "https://buy.stripe.com/00wfZg5XfaEUfdo5cD4c80L",
    "3:niebieski-bialy-bialy": "https://buy.stripe.com/4gMcN42L3aEU8P0fRh4c80M",
    "3:niebieski-bialy-szary": "https://buy.stripe.com/5kQ3cu99r9AQ5CO48z4c80N",
    "3:niebieski-szary-szary": "https://buy.stripe.com/3cIbJ0dpHcN29T4dJ94c80O",
    "3:rozowy-rozowy-rozowy": "https://buy.stripe.com/7sYeVcclD28oghscF54c80P",
    "3:rozowy-rozowy-fioletowy": "https://buy.stripe.com/eVqdR871j8wMghsawX4c80Q",
    "3:rozowy-rozowy-zielony": "https://buy.stripe.com/28EdR8adv5kA5CObB14c80R",
    "3:rozowy-rozowy-bialy": "https://buy.stripe.com/8x28wO3P79AQfdoeNd4c80S",
    "3:rozowy-rozowy-szary": "https://buy.stripe.com/6oU6oG5XfeVa0iu7kL4c80T",
    "3:rozowy-fioletowy-fioletowy": "https://buy.stripe.com/bJe8wO4TbaEU6GS7kL4c80U",
    "3:rozowy-fioletowy-zielony": "https://buy.stripe.com/fZueVc2L38wM0iudJ94c80V",
    "3:rozowy-fioletowy-bialy": "https://buy.stripe.com/5kQ8wO0CVaEU3uG7kL4c80W",
    "3:rozowy-fioletowy-szary": "https://buy.stripe.com/dRmbJ02L35kA1mycF54c80X",
    "3:rozowy-zielony-zielony": "https://buy.stripe.com/7sY4gyclDeVa6GS9sT4c80Y",
    "3:rozowy-zielony-bialy": "https://buy.stripe.com/00wcN4clD5kA9T4gVl4c80Z",
    "3:rozowy-zielony-szary": "https://buy.stripe.com/aFa00idpH5kAc1cfRh4c810",
    "3:rozowy-bialy-bialy": "https://buy.stripe.com/fZueVcbhz00g4yKdJ94c811",
    "3:rozowy-bialy-szary": "https://buy.stripe.com/8x28wO85ncN21my9sT4c812",
    "3:rozowy-szary-szary": "https://buy.stripe.com/3cI8wO3P7bIY4yK0Wn4c813",
    "3:fioletowy-fioletowy-fioletowy": "https://buy.stripe.com/7sYaEW4Tb8wMfdo48z4c814",
    "3:fioletowy-fioletowy-zielony": "https://buy.stripe.com/4gM8wO2L3dR66GSeNd4c815",
    "3:fioletowy-fioletowy-bialy": "https://buy.stripe.com/fZubJ071j8wMd5g9sT4c816",
    "3:fioletowy-fioletowy-szary": "https://buy.stripe.com/4gMbJ05Xf6oE2qC7kL4c817",
    "3:fioletowy-zielony-zielony": "https://buy.stripe.com/8x2dR8clD5kA0iudJ94c818",
    "3:fioletowy-zielony-bialy": "https://buy.stripe.com/5kQ8wO4Tb3cs4yK20r4c819",
    "3:fioletowy-zielony-szary": "https://buy.stripe.com/bJe8wO85n14k5CO0Wn4c81a",
    "3:fioletowy-bialy-bialy": "https://buy.stripe.com/00waEWbhz00g4yKbB14c81b",
    "3:fioletowy-bialy-szary": "https://buy.stripe.com/9B66oG1GZ8wM0iu9sT4c81c",
    "3:fioletowy-szary-szary": "https://buy.stripe.com/cNi4gy71j3cs3uGdJ94c81d",
    "3:zielony-zielony-zielony": "https://buy.stripe.com/14A8wOfxP3cs8P0bB14c81e",
    "3:zielony-zielony-bialy": "https://buy.stripe.com/7sYfZgfxPeVa2qC8oP4c81f",
    "3:zielony-zielony-szary": "https://buy.stripe.com/28E4gy4TbbIY1mybB14c81g",
    "3:zielony-bialy-bialy": "https://buy.stripe.com/3cI9AS71j6oE5COfRh4c81h",
    "3:zielony-bialy-szary": "https://buy.stripe.com/8x28wO4TbdR6e9k0Wn4c81i",
    "3:zielony-szary-szary": "https://buy.stripe.com/bJecN4dpH3csfdo8oP4c81j",
    "3:bialy-bialy-bialy": "https://buy.stripe.com/eVq3cu3P73cs5CO7kL4c81k",
    "3:bialy-bialy-szary": "https://buy.stripe.com/7sY9AS3P78wM1myawX4c81l",
    "3:bialy-szary-szary": "https://buy.stripe.com/3cIeVc1GZ9AQd5g0Wn4c81m",
    "3:szary-szary-szary": "https://buy.stripe.com/14A8wOclDdR68P06gH4c81n"
  },

  // Kolory do wyboru (kolejność = kolejność na stronie). Domyślne w zestawach: po kolei z tej listy.
  kolory: [
    { id: "niebieski", nazwa: "Niebieski", hex: "#B9D3EC", zdjecia: ["img/g-niebieski-studio.webp", "img/g-niebieski-plecak.webp", "img/g-niebieski-dlon.webp"] },
    { id: "rozowy", nazwa: "Różowy", hex: "#EFC9C0", zdjecia: ["img/g-rozowy-studio.webp", "img/g-rozowy-plecak.webp", "img/g-rozowy-dlon.webp"] },
    { id: "fioletowy", nazwa: "Fioletowy", hex: "#C6BCF0", zdjecia: ["img/g-fioletowy-studio.webp", "img/g-fioletowy-plecak.webp", "img/g-fioletowy-dlon.webp"] },
    { id: "zielony", nazwa: "Zielony", hex: "#C8E6A6", zdjecia: ["img/g-zielony-studio.webp", "img/g-zielony-plecak.webp", "img/g-zielony-dlon.webp"] },
    { id: "bialy", nazwa: "Biały", hex: "#ECEAE6", zdjecia: ["img/g-bialy-studio.webp"] },
    { id: "szary", nazwa: "Szary", hex: "#6E7072", zdjecia: ["img/g-szary-studio.webp", "img/g-szary-plecak.webp", "img/g-szary-dlon.webp"] }
  ],

  /* Teksty dostawy. Przy dropshippingu wpisz UCZCIWY czas dostawy od dostawcy. */
  dostawa: {
    darmowa: true,
    czas: "5–9 dni roboczych",
  },

  kontakt: {
    sprzedawca: "Michał Tchórzewski",
    email: "pingokontakt@outlook.com",
    /* Adres do korespondencji i zwrotów — wymagany przez prawo konsumenckie.
       Wpisz np. "ul. Przykładowa 1, 00-000 Miasto". */
    adres: "Paczkomat InPost LUK04M, ul. Stodolna 26, 21-400 Łuków (odbiorca: Michał Tchórzewski)",
  },

  /* Prawdziwe opinie klientów (np. z maila / Instagrama, za ich zgodą).
     Puste = sekcja opinii się nie wyświetla. Nie wpisuj zmyślonych opinii — to nielegalne (UOKiK).
     Przykład: { autor: "Anna, mama Zosi", tekst: "...", gwiazdki: 5 } */
  opinie: [],

  /* Google Analytics 4 — identyfikator tagu Google: "G-XXXXXXXXXX" albo "GTM-XXXXXXX".
     Ładuje się dopiero po zgodzie na cookies. */
  googleAnalyticsId: "G-P7TVTWLMW6",

  /* Opcjonalnie: ID Meta Pixel (Facebook/Instagram Ads). Ładuje się dopiero po zgodzie na cookies. */
  metaPixelId: "",
};
