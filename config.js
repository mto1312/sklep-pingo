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

  // Kolory do wyboru (kolejność = kolejność na stronie). Domyślne w zestawach: po kolei z tej listy.
  kolory: [
    { id: "niebieski", nazwa: "Niebieski", hex: "#B9D3EC", zdjecia: ["img/g-niebieski-studio.webp", "img/g-niebieski-plecak.webp", "img/g-niebieski-dlon.webp", "img/kolor-niebieski.webp"] },
    { id: "rozowy", nazwa: "Różowy", hex: "#EFC9C0", zdjecia: ["img/g-rozowy-studio.webp", "img/g-rozowy-plecak.webp", "img/g-rozowy-dlon.webp", "img/kolor-rozowy.webp"] },
    { id: "fioletowy", nazwa: "Fioletowy", hex: "#C6BCF0", zdjecia: ["img/g-fioletowy-studio.webp", "img/g-fioletowy-plecak.webp", "img/g-fioletowy-dlon.webp", "img/kolor-fioletowy.webp"] },
    { id: "zielony", nazwa: "Zielony", hex: "#C8E6A6", zdjecia: ["img/g-zielony-studio.webp", "img/g-zielony-plecak.webp", "img/g-zielony-dlon.webp", "img/kolor-zielony.webp"] },
    { id: "bialy", nazwa: "Biały", hex: "#ECEAE6", zdjecia: ["img/g-bialy-studio.webp", "img/kolor-bialy.webp"] },
    { id: "szary", nazwa: "Szary", hex: "#6E7072", zdjecia: ["img/g-szary-studio.webp", "img/g-szary-plecak.webp", "img/g-szary-dlon.webp", "img/kolor-szary.webp"] }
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
