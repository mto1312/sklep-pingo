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
      cena: 119,
      stripeLink: "",
    },
    {
      id: "2",
      nazwa: "2 alarmy",
      opis: "Dla rodzeństwa lub na prezent",
      cena: 189,
      odznaka: "Najczęściej wybierany",
      stripeLink: "",
      domyslny: true,
    },
    {
      id: "3",
      nazwa: "3 alarmy",
      opis: "Największa oszczędność dla rodziny",
      cena: 219,
      odznaka: "Najlepsza oferta",
      stripeLink: "",
    },
  ],

  /* Cena jednej sztuki — z niej liczona jest oszczędność zestawów ("oszczędzasz X zł"). */
  cenaZaSztuke: 119,

  /* Teksty dostawy. Przy dropshippingu wpisz UCZCIWY czas dostawy od dostawcy. */
  dostawa: {
    darmowa: true,
    czas: "3–7 dni roboczych",
  },

  kontakt: {
    email: "kontakt@twojadomena.pl",
  },

  /* Prawdziwe opinie klientów (np. z maila / Instagrama, za ich zgodą).
     Puste = sekcja opinii się nie wyświetla. Nie wpisuj zmyślonych opinii — to nielegalne (UOKiK).
     Przykład: { autor: "Anna, mama Zosi", tekst: "...", gwiazdki: 5 } */
  opinie: [],

  /* Opcjonalnie: ID Meta Pixel (Facebook/Instagram Ads). Ładuje się dopiero po zgodzie na cookies. */
  metaPixelId: "",
};
