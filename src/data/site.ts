// Wszystkie dane firmy w jednym miejscu. Komponenty biorą treść stąd.
// Źródło faktów: obecna strona firmy LUBREN. Niczego tu nie dopisujemy bez potwierdzenia.

export type CategoryId = 'swiatynie' | 'cerkwie' | 'publiczne' | 'kamienice';

export const site = {
  /** Wersja demonstracyjna: noindex, nofollow, pasek o koncepcji. */
  demo: true,

  name: 'LUBREN',
  legalName: 'LUBREN Monika Wereski',
  tagline: 'Konserwacja zabytków · Budownictwo',
  since: 2005,

  /** Prawdziwe logo firmy (gryf + napis), przezroczyste tło. */
  logo: { file: 'zdjecia/lubren-logo.svg', alt: 'LUBREN', width: 294, height: 68 },

  phone: '(81) 525 26 17',
  phoneHref: 'tel:+48815252617',
  email: 'biuro@lubren.pl',
  address: {
    street: 'ul. Niecała 3/5',
    postalCode: '20-080',
    city: 'Lublin',
    region: 'lubelskie',
  },
  nip: '713-194-42-19',
  regon: '060030840',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('LUBREN, ul. Niecała 3/5, 20-080 Lublin'),

  /** Klucz Web3Forms. Pusty = tryb demo (formularz nic nie wysyła). */
  web3formsKey: '',

  concept: {
    text: 'Wstępna koncepcja nowej strony przygotowana przez Witrynownię. To nie jest oficjalna strona firmy LUBREN.',
    author: 'Witrynownia',
    url: 'https://witrynownia.com',
  },

  seo: {
    title: 'LUBREN – konserwacja zabytków i budownictwo, Lublin (koncepcja strony)',
    description:
      'Wstępna koncepcja nowej strony firmy LUBREN z Lublina: renowacja i konserwacja obiektów zabytkowych, budownictwo ogólne. Nieoficjalny podgląd przygotowany przez Witrynownię.',
  },

  nav: [
    { label: 'O firmie', href: '#o-firmie' },
    { label: 'Oferta', href: '#oferta' },
    { label: 'Realizacje', href: '#realizacje' },
    { label: 'Nagrody', href: '#nagrody' },
    { label: 'Kontakt', href: '#kontakt' },
  ],

  hero: {
    eyebrow: 'Lublin · od 2005 roku',
    titleStart: 'Przywracamy zabytkom',
    titleAccent: 'dawną świetność',
    lead: 'Odnawiamy i konserwujemy obiekty wpisane do rejestru zabytków. Prowadzimy też budowy i remonty w budownictwie ogólnym i przemysłowym.',
    image: { file: 'hero.jpg', alt: 'Katedra w Zamościu', label: 'Katedra w Zamościu' },
  },

  facts: [
    { value: 'od 2005', label: 'roku na rynku budowlano-konserwatorskim' },
    { value: 'kilkudziesięciu', label: 'wykwalifikowanych pracowników' },
    { value: 'rejestr zabytków', label: 'realizacje na obiektach wpisanych do rejestru' },
    { value: 'Lublin, Zamość, Warszawa, Radom, Przemyśl…', label: 'wybrane miejsca naszych realizacji', small: true },
  ],

  about: {
    title: 'Rzemiosło w służbie historii',
    paragraphs: [
      'Od 2005 roku działamy na rynku budowlano-konserwatorskim. Specjalizujemy się w renowacji i konserwacji obiektów zabytkowych. Naszym celem jest odbudowa, renowacja i konserwacja dóbr kultury i sztuki oraz przywracanie im dawnej świetności, także przy użyciu nowoczesnych metod konserwacji.',
      'Zatrudniamy kilkudziesięciu wykwalifikowanych pracowników, a kadra kierownicza ma doświadczenie i stosowne uprawnienia. Doradzamy i proponujemy rozwiązania na każdym etapie prac. Pracujemy pod nadzorem specjalistów, dbając o wartość architektoniczną i historyczną budowli.',
      'Szczególnie bliska jest nam ochrona i rewitalizacja zabytków lokalnych: wiele naszych realizacji powstało w województwie lubelskim, z którym się utożsamiamy. Podejmujemy się też zleceń z budownictwa ogólnego i przemysłowego, takich jak budowa pawilonu z wybiegami dla żyraf i innych zwierząt Afryki w ZOO w Zamościu czy remont budynku Sądu Okręgowego w Lublinie.',
    ],
    quote: 'Z dbałością o wartość architektoniczną i historyczną każdej budowli.',
    image: { file: 'o-firmie.jpg', alt: 'Prace firmy LUBREN przy jednym z obiektów', label: 'Zdjęcie z realizacji' },
  },

  offer: [
    {
      numeral: 'I',
      title: 'Konserwacja i renowacja zabytków',
      featured: true,
      intro:
        'Nasza specjalizacja. Prace przy obiektach wpisanych do rejestru zabytków, prowadzone pod nadzorem specjalistów, także z użyciem nowoczesnych metod konserwacji.',
      items: ['Konserwacja zabytków', 'Renowacje i naprawy', 'Rzeźby, pomniki, monumenty'],
    },
    {
      numeral: 'II',
      title: 'Budownictwo ogólne i obiekty pod klucz',
      items: ['Budowa obiektów pod klucz', 'Przebudowy i adaptacje pomieszczeń', 'Hale sportowe, sale gimnastyczne', 'Baseny, pływalnie'],
    },
    {
      numeral: 'III',
      title: 'Remonty i wykończenia wnętrz',
      items: ['Remonty i naprawy', 'Wykończenia wnętrz, malowanie', 'Remonty łazienek i sanitariatów', 'Usługi glazurnicze'],
    },
    {
      numeral: 'IV',
      title: 'Infrastruktura i mała architektura',
      items: ['Mosty, wiadukty', 'Budowa i remonty dróg, ulic, chodników', 'Usługi brukarskie', 'Aleje spacerowe, mała architektura', 'Baseny, fontanny'],
    },
  ],

  categories: [
    { id: 'swiatynie', label: 'Świątynie i klasztory' },
    { id: 'cerkwie', label: 'Cerkwie' },
    { id: 'publiczne', label: 'Budynki użyteczności publicznej' },
    { id: 'kamienice', label: 'Kamienice i wille' },
  ] as { id: CategoryId; label: string }[],

  featuredProjects: [
    { file: 'teatr-wielki.jpg', name: 'Teatr Wielki – Opera Narodowa', place: 'Warszawa', cat: 'publiczne' },
    { file: 'katedra-zamosc.jpg', name: 'Katedra w Zamościu', place: 'Zamość', cat: 'swiatynie' },
    { file: 'dominikanie-lublin.jpg', name: 'Klasztor oo. Dominikanów', place: 'Lublin', cat: 'swiatynie', award: 'Laur Konserwatorski 2013' },
    { file: 'cerkiew-dolhobyczow.jpg', name: 'Cerkiew pw. św. Symeona Słupnika', place: 'Dołhobyczów', cat: 'cerkwie' },
    { file: 'willa-rozana.jpg', name: 'Willa Różana', place: 'Nałęczów', cat: 'kamienice' },
    { file: 'sad-lublin.jpg', name: 'Sąd Okręgowy, Plac Czechowicza 1', place: 'Lublin', cat: 'publiczne' },
    { file: 'kamienica-rynek4.jpg', name: 'Kamienica Rynek 4 – Trybunalska', place: 'Lublin', cat: 'kamienice' },
    { file: 'zoo-zamosc.jpg', name: 'ZOO – wybieg dla żyraf i innych zwierząt Afryki', place: 'Zamość', cat: 'publiczne' },
  ] as { file: string; name: string; place: string; cat: CategoryId; award?: string }[],

  /** Pełna lista realizacji 2005–2015 z obecnej strony (kolejność jak u firmy). */
  allProjects: [
    { name: 'Cerkiew pw. św. Mikołaja Cudotwórcy w Dratowie', cat: 'cerkwie' },
    { name: 'Sąd Okręgowy w Radomiu', cat: 'publiczne' },
    { name: 'Sąd Okręgowy w Lublinie – wozownia', cat: 'publiczne' },
    { name: 'Klasztor oo. Bernardynów w Hrubieszowie', cat: 'swiatynie' },
    { name: 'Klasztor oo. Bernardynów w Radecznicy', cat: 'swiatynie', award: 'Wyróżnienie „DOM 2011”' },
    { name: 'Kościół Wniebowzięcia NMP w Skierbieszowie', cat: 'swiatynie' },
    { name: 'Kościół pw. św. Marii Magdaleny w Łęcznej', cat: 'swiatynie' },
    { name: 'Kamienice Staromiejskie w Przemyślu', cat: 'kamienice' },
    { name: 'Kościół w Nehrybce', cat: 'swiatynie' },
    { name: 'Cerkiew św. Mikołaja Cudotwórcy w Tomaszowie Lubelskim', cat: 'cerkwie' },
    { name: 'Willa Różana w Nałęczowie', cat: 'kamienice' },
    { name: 'Cerkiew Opieki Matki Bożej w Bończy', cat: 'cerkwie' },
    { name: 'Kościół pw. św. Jana Chrzciciela w Kłoczewie', cat: 'swiatynie' },
    { name: 'Synagoga w Zamościu', cat: 'swiatynie' },
    { name: 'Cerkiew Zaśnięcia NMP w Szczebrzeszynie', cat: 'cerkwie' },
    { name: 'Klasztor oo. Kapucynów w Lublinie', cat: 'swiatynie' },
    { name: 'Cerkiew pw. św. Symeona Słupnika w Dołhobyczowie', cat: 'cerkwie' },
    { name: 'Klasztor oo. Dominikanów w Lublinie', cat: 'swiatynie', award: 'Laur Konserwatorski 2013' },
    { name: 'Kamienica Rynek 4 w Lublinie – Trybunalska', cat: 'kamienice' },
    { name: 'Katedra w Zamościu', cat: 'swiatynie' },
    { name: 'Dzwonnica – wieża widokowa w Zamościu', cat: 'swiatynie' },
    { name: 'Teatr Wielki – Opera Narodowa w Warszawie', cat: 'publiczne' },
    { name: 'ZOO w Zamościu – wybieg dla żyraf i innych zwierząt Afryki', cat: 'publiczne' },
    { name: 'Teatr Komedia w Warszawie', cat: 'publiczne' },
    { name: 'Sąd Rejonowy w Lublinie, ul. Krakowskie Przedmieście 76', cat: 'publiczne' },
    { name: 'Kamienica przy ul. Niecałej 3 w Lublinie', cat: 'kamienice' },
    { name: 'Hotel Alter w Lublinie, ul. Grodzka 30', cat: 'publiczne' },
    { name: 'Sąd Okręgowy w Lublinie, Plac Czechowicza 1', cat: 'publiczne' },
  ] as { name: string; cat: CategoryId; award?: string }[],

  awards: [
    {
      file: 'laur-2015.jpg',
      year: '2015',
      title: 'Laur Konserwatorski',
      org: 'Nagroda Lubelskiego Wojewódzkiego Konserwatora Zabytków',
      work: 'Remont i konserwacja wnętrz Sądu Rejonowego Lublin-Zachód w Lublinie',
    },
    {
      file: 'laur-2013.jpg',
      year: '2013',
      title: 'Laur Konserwatorski',
      org: 'Nagroda Lubelskiego Wojewódzkiego Konserwatora Zabytków',
      work: 'Remont i konserwacja Kaplicy Tyszkiewiczów w bazylice oo. Dominikanów w Lublinie',
    },
    {
      file: 'wyroznienie.jpg',
      year: '2011',
      title: 'Wyróżnienie w konkursie „DOM 2011” o Kryształową Cegłę',
      org: 'Kategoria: rewaloryzacja obiektów zabytkowych',
      work: 'Klasztor oo. Bernardynów w Radecznicy',
    },
  ],

  audiences: [
    {
      title: 'Parafie i zarządcy zabytków',
      need: 'Prace przy zabytku wymagają wiedzy konserwatorskiej, właściwej dokumentacji i ostrożności wobec historycznej substancji.',
      answer: 'Mamy w dorobku realizacje w kościołach, klasztorach i cerkwiach, także na obiektach wpisanych do rejestru zabytków. Prace prowadzimy pod nadzorem specjalistów.',
    },
    {
      title: 'Samorządy i instytucje',
      need: 'Obiekt publiczny potrzebuje wykonawcy z uprawnieniami i doświadczeniem w podobnych budynkach.',
      answer: 'Realizacje m.in. w budynkach sądów w Lublinie i Radomiu, teatrów w Warszawie i w ZOO w Zamościu. Kadra kierownicza ma stosowne uprawnienia.',
    },
    {
      title: 'Inwestorzy prywatni',
      need: 'Remont kamienicy, adaptacja wnętrz czy budowa pod klucz wymagają dobrego planu jeszcze przed rozpoczęciem prac.',
      answer: 'Doradzamy i proponujemy rozwiązania na każdym etapie. Realizacje m.in.: Willa Różana w Nałęczowie, Hotel Alter i kamienice w Lublinie.',
    },
  ],

  formObjectTypes: ['Obiekt zabytkowy', 'Obiekt sakralny', 'Budynek publiczny', 'Kamienica lub dom', 'Wnętrza', 'Inne'],
};
