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
      stripeLink: "https://buy.stripe.com/test_8x25kCbhJc5p18j6RD57W00",
    },
    {
      id: "2",
      nazwa: "2 alarmy",
      opis: "Dla rodzeństwa lub na prezent",
      cena: 149,
      odznaka: "Najczęściej wybierany",
      stripeLink: "https://buy.stripe.com/test_8x2bJ071tb1l04f8ZL57W01",
      domyslny: true,
    },
    {
      id: "3",
      nazwa: "3 alarmy",
      opis: "Największa oszczędność dla rodziny",
      cena: 199,
      odznaka: "Najlepsza oferta",
      stripeLink: "https://buy.stripe.com/test_3cIbJ0fxZd9taIT4Jv57W02",
    },
  ],

  /* Cena jednej sztuki — z niej liczona jest oszczędność zestawów ("oszczędzasz X zł"). */
  cenaZaSztuke: 89,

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
