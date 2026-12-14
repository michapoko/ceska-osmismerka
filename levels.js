// Sdílený katalog úrovní pro herní obrazovku i interaktivní mapu.
window.GAME_MAP = {
  title: "Les na okraji města",
  subtitle: "První výprava · krajina, kde končí ulice a začíná les",
  description: "Vydej se z městských ulic do starého lesa. Cestou prozkoumej zvířata, rostliny, potok i lesní zákoutí.",
  areas: [
    {
      id: "nature",
      chapter: 1,
      title: "PŘÍRODA",
      name: "Les na okraji města",
      description: "Pět zastavení v jednom živém lese. Každé ukrývá osm slov.",
      levels: [
        {
          id: "forest-01",
          chapter: 1,
          sublevel: 1,
          title: "LESNÍ STEZKA",
          name: "První výprava do lesa",
          mapLabel: "Lesní stezka",
          description: "Rozhlédni se kolem sebe a poznej les jako celek. Tvoje první kroky vedou mezi stromy, vodou a lesními obyvateli.",
          hint: "Javor, liška, potok, srna, mech, datel, kámen a zajíc. Všechno začíná tady.",
          x: 130, y: 455,
          words: ["JAVOR", "LIŠKA", "POTOK", "SRNA", "MECH", "DATEL", "KÁMEN", "ZAJÍC"]
        },
        {
          id: "animals-01",
          chapter: 1,
          sublevel: 2,
          title: "ZVÍŘATA",
          name: "Zvířata v lese",
          mapLabel: "Zvířata",
          description: "Prozkoumej lesní pěšiny a najdi obyvatele, kteří se schovávají mezi stromy.",
          hint: "Stopy v mechu, šustění v kapradí a oči mezi větvemi.",
          x: 255, y: 300,
          words: ["LIŠKA", "SRNA", "JEŽEK", "ZAJÍC", "DATEL", "SOVA", "VYDRA", "VČELA"]
        },
        {
          id: "plants-01",
          chapter: 1,
          sublevel: 3,
          title: "ROSTLINY",
          name: "Stromy a květiny",
          mapLabel: "Rostliny",
          description: "Poznej stromy, mech i květiny, které lemují lesní cestu.",
          hint: "Zelené koruny, měkký mech a květy na slunné mýtině.",
          x: 480, y: 170,
          words: ["JAVOR", "BŘÍZA", "SMRK", "DUB", "MECH", "KAPRADÍ", "KOPRETINA", "FIALKA"]
        },
        {
          id: "water-01",
          chapter: 1,
          sublevel: 4,
          title: "U POTOKA",
          name: "Tajemství potoka",
          mapLabel: "Potok",
          description: "Sleduj vodu mezi kameny a hledej, co žije na břehu i pod hladinou.",
          hint: "Žbluňkání vody, vážky a tiché tůňky.",
          x: 700, y: 420,
          words: ["POTOK", "ŽÁBA", "VÁŽKA", "LEKNÍN", "RÁKOS", "PSTRUH", "KÁMEN", "TŮŇ"]
        },
        {
          id: "berries-01",
          chapter: 1,
          sublevel: 5,
          title: "LESNÍ PLODY",
          name: "Plody a houby",
          mapLabel: "Plody",
          description: "Vydej se do hlubšího lesa, kde pod listím rostou houby a mezi kapradím dozrávají plody.",
          hint: "Košík se bude hodit. Pozor, ne všechno se sbírá!",
          x: 300, y: 535,
          words: ["BORŮVKA", "MALINA", "HOUBA", "HŘIB", "ŽALUD", "ŠIŠKA", "OSTRUŽINA", "JAHODA"]
        },
        {
          id: "birds-01",
          chapter: 1,
          sublevel: 6,
          title: "PTÁCI A HMYZ",
          name: "Křídla nad mýtinou",
          mapLabel: "Křídla",
          description: "Zvedni hlavu do korun stromů a pozoruj malé i velké letce.",
          hint: "Zpěv z větví, bzukot u květů a křídla nad mýtinou.",
          x: 760, y: 205,
          words: ["SÝKORA", "SOJKA", "KOS", "DATEL", "VLAŠTOVKA", "ČMELÁK", "MOTÝL", "MRAVENEC"]
        }
      ]
    }
  ],
  futureAreas: [
    { id: "town", name: "Město", note: "Další výprava", x: 835, y: 78 },
    { id: "hills", name: "Za městem", note: "Připravujeme", x: 910, y: 535 }
  ]
};
window.GAME_LEVELS = window.GAME_MAP.areas.flatMap(area => area.levels);
