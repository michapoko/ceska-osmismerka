// Sdílený katalog všech oblastí a úrovní pro hru i interaktivní mapu.
window.GAME_MAP = {
  title: "Dobrodružná cesta",
  subtitle: "Od lesní pěšiny přes městské ulice až do otevřené krajiny.",
  description: "Prozkoumej tři oblasti. Každé místo ukrývá vlastní osmisměrku a osm slov.",
  areas: [
    {
      id: "nature",
      chapter: 1,
      title: "PŘÍRODA",
      name: "Les na okraji města",
      description: "Šest zastavení v lese, který začíná hned za posledními domy.",
      levels: [
        {
          id: "forest-01", chapter: 1, sublevel: 1, title: "LESNÍ STEZKA",
          name: "První výprava do lesa", mapLabel: "Lesní stezka",
          description: "Rozhlédni se kolem sebe a poznej les jako celek. Tvoje první kroky vedou mezi stromy, vodou a lesními obyvateli.",
          hint: "Javor, liška, potok, srna, mech, datel, kámen a zajíc. Všechno začíná tady.",
          x: 130, y: 180, labelSide: "below",
          words: ["JAVOR", "LIŠKA", "POTOK", "SRNA", "MECH", "DATEL", "KÁMEN", "ZAJÍC"]
        },
        {
          id: "animals-01", chapter: 1, sublevel: 2, title: "ZVÍŘATA",
          name: "Zvířata v lese", mapLabel: "Zvířata",
          description: "Prozkoumej lesní pěšiny a najdi obyvatele, kteří se schovávají mezi stromy.",
          hint: "Stopy v mechu, šustění v kapradí a oči mezi větvemi.",
          x: 260, y: 390, labelSide: "above",
          words: ["LIŠKA", "SRNA", "JEŽEK", "ZAJÍC", "DATEL", "SOVA", "VYDRA", "VČELA"]
        },
        {
          id: "plants-01", chapter: 1, sublevel: 3, title: "ROSTLINY",
          name: "Stromy a květiny", mapLabel: "Rostliny",
          description: "Poznej stromy, mech i květiny, které lemují lesní cestu.",
          hint: "Zelené koruny, měkký mech a květy na slunné mýtině.",
          x: 420, y: 230, labelSide: "below",
          words: ["JAVOR", "BŘÍZA", "SMRK", "DUB", "MECH", "KAPRADÍ", "KOPRETINA", "FIALKA"]
        },
        {
          id: "water-01", chapter: 1, sublevel: 4, title: "U POTOKA",
          name: "Tajemství potoka", mapLabel: "Potok",
          description: "Sleduj vodu mezi kameny a hledej, co žije na břehu i pod hladinou.",
          hint: "Žbluňkání vody, vážky a tiché tůňky.",
          x: 110, y: 640, labelSide: "above",
          words: ["POTOK", "ŽÁBA", "VÁŽKA", "LEKNÍN", "RÁKOS", "PSTRUH", "KÁMEN", "TŮŇ"]
        },
        {
          id: "berries-01", chapter: 1, sublevel: 5, title: "LESNÍ PLODY",
          name: "Plody a houby", mapLabel: "Plody a houby",
          description: "Vydej se do hlubšího lesa, kde pod listím rostou houby a mezi kapradím dozrávají plody.",
          hint: "Košík se bude hodit. Pozor, ne všechno se sbírá!",
          x: 270, y: 780, labelSide: "above",
          words: ["BORŮVKA", "MALINA", "HOUBA", "HŘIB", "ŽALUD", "ŠIŠKA", "OSTRUŽINA", "JAHODA"]
        },
        {
          id: "birds-01", chapter: 1, sublevel: 6, title: "PTÁCI A HMYZ",
          name: "Křídla nad mýtinou", mapLabel: "Ptáci a hmyz",
          description: "Zvedni hlavu do korun stromů a pozoruj malé i velké letce.",
          hint: "Zpěv z větví, bzukot u květů a křídla nad mýtinou.",
          x: 420, y: 640, labelSide: "above",
          words: ["SÝKORA", "SOJKA", "KOS", "DATEL", "VLAŠTOVKA", "ČMELÁK", "MOTÝL", "MRAVENEC"]
        }
      ]
    },
    {
      id: "town",
      chapter: 2,
      title: "MĚSTO",
      name: "Ulice, náměstí a parky",
      description: "Šest zastavení mezi starými domy, obchody, dopravou a městskými zákoutími.",
      levels: [
        {
          id: "town-01", chapter: 2, sublevel: 1, title: "NÁMĚSTÍ",
          name: "Srdce města", mapLabel: "Náměstí",
          description: "Projdi se po hlavním náměstí a prohlédni si budovy, kašnu i tržiště.",
          hint: "Uprostřed města se potkávají lidé, příběhy i staré hodiny.",
          x: 760, y: 420, labelSide: "below",
          words: ["NÁMĚSTÍ", "RADNICE", "KAŠNA", "LAVIČKA", "HODINY", "SOCHA", "DLAŽBA", "TRH"]
        },
        {
          id: "town-02", chapter: 2, sublevel: 2, title: "OBCHODY",
          name: "Výlohy a obchůdky", mapLabel: "Obchody",
          description: "Nakoukni do výloh a zjisti, co všechno najdeš v městských obchodech.",
          hint: "Vůně čerstvého pečiva, knihy, pošta a světla výloh.",
          x: 970, y: 225, labelSide: "below",
          words: ["PEKÁRNA", "LÉKÁRNA", "OBCHOD", "KINO", "KAVÁRNA", "POŠTA", "VÝLOHA", "KNIHA"]
        },
        {
          id: "town-03", chapter: 2, sublevel: 3, title: "DOPRAVA",
          name: "Městský ruch", mapLabel: "Doprava",
          description: "Sleduj město v pohybu. Najdi dopravní prostředky i místa, kde se zastavují.",
          hint: "Cinknutí tramvaje, zelená na semaforu a autobus na zastávce.",
          x: 555, y: 330, labelSide: "above",
          words: ["TRAMVAJ", "AUTOBUS", "KOLO", "TAXI", "VLAK", "SILNICE", "SEMAFOR", "ZASTÁVKA"]
        },
        {
          id: "town-04", chapter: 2, sublevel: 4, title: "MĚSTSKÝ PARK",
          name: "Zelená oáza", mapLabel: "Městský park",
          description: "Na chvíli uteč od ruchu ulic do parku s lavičkami, hřištěm a rybníkem.",
          hint: "Pod korunami stromů je i ve velkém městě klid.",
          x: 585, y: 635, labelSide: "above",
          words: ["FONTÁNA", "HŘIŠTĚ", "LAVIČKA", "TRÁVNÍK", "KVĚTINA", "RYBNÍK", "MOSTEK", "STROM"]
        },
        {
          id: "town-05", chapter: 2, sublevel: 5, title: "KULTURA",
          name: "Město příběhů", mapLabel: "Kino",
          description: "Navštiv místa, kde se hraje, vystavuje, čte a poslouchá hudba.",
          hint: "Zhasnou světla, zvedne se opona a začíná představení.",
          x: 970, y: 625, labelSide: "below",
          words: ["DIVADLO", "MUZEUM", "GALERIE", "KONCERT", "HUDBA", "KNIHA", "OBRAZ", "JEVIŠTĚ"]
        },
        {
          id: "town-06", chapter: 2, sublevel: 6, title: "ŠKOLA",
          name: "Školní dvůr", mapLabel: "Škola",
          description: "Prozkoumej třídu, školní pomůcky i zvonek, který oznamuje konec hodiny.",
          hint: "Sešit na lavici, tužka v ruce a tabule před tebou.",
          x: 940, y: 805, labelSide: "above",
          words: ["ŠKOLA", "TŘÍDA", "TABULE", "UČITEL", "ŽÁK", "SEŠIT", "TUŽKA", "ZVONEK"]
        }
      ]
    },
    {
      id: "outskirts",
      chapter: 3,
      title: "ZA MĚSTEM",
      name: "Vesnice, pole a kopce",
      description: "Dvanáct zastavení za posledními domy: na loukách, ve vesnici, v sadech, u vody i na dalších cestách.",
      levels: [
        {
          id: "beyond-01", chapter: 3, sublevel: 1, title: "POLE A LOUKY",
          name: "Otevřená krajina", mapLabel: "Pole a louky",
          description: "Vydej se po polní cestě mezi loukami a poli, kde dozrává obilí a pracuje traktor.",
          hint: "Dlouhé řádky v půdě, zlaté klasy a seno na louce.",
          x: 1090, y: 220, labelSide: "below",
          words: ["POLE", "LOUKA", "MEZE", "PŠENICE", "JEČMEN", "SENO", "TRAKTOR", "BRÁZDA"]
        },
        {
          id: "beyond-02", chapter: 3, sublevel: 2, title: "VESNICE",
          name: "Malá vesnice", mapLabel: "Vesnice",
          description: "Projdi náves, starý statek a místa, kde se potkávají sousedé.",
          hint: "Kostelní věž, studna a vrata do dvora.",
          x: 1260, y: 405, labelSide: "above",
          words: ["NÁVES", "STATEK", "STODOLA", "KOSTEL", "STUDNA", "PLOT", "DVŮR", "CHLÉV"]
        },
        {
          id: "beyond-03", chapter: 3, sublevel: 3, title: "KOPCE",
          name: "Cesty do kopců", mapLabel: "Kopce",
          description: "Vystoupej po kamenité stezce a rozhlédni se po krajině z vyššího místa.",
          hint: "Hřeben, svah a pěkný výhled do údolí.",
          x: 1430, y: 220, labelSide: "below",
          words: ["KOPEC", "VRCH", "HŘEBEN", "ÚBOČÍ", "STEZKA", "VÝHLED", "KAMENÍ", "SVAH"]
        },
        {
          id: "beyond-04", chapter: 3, sublevel: 4, title: "SAD",
          name: "Ovocný sad", mapLabel: "Sad",
          description: "Projděte se mezi ovocnými stromy a objevte, co dozrává na větvích.",
          hint: "Na jaře květy, na podzim ovoce do košíku.",
          x: 1090, y: 650, labelSide: "above",
          words: ["SAD", "JABLOŇ", "HRUŠEŇ", "TŘEŠEŇ", "ŠVESTKA", "OŘECH", "VĚTEV", "KVĚT"]
        },
        {
          id: "beyond-05", chapter: 3, sublevel: 5, title: "NÁDRAŽÍ",
          name: "Malé nádraží", mapLabel: "Nádraží",
          description: "Zastav se na venkovském nádraží a prohlédni si koleje, vagony i výhybky.",
          hint: "Za chvíli přijede vlak. Máš jízdenku?",
          x: 1260, y: 780, labelSide: "above",
          words: ["NÁDRAŽÍ", "KOLEJE", "VAGON", "LOKOMOTIVA", "NÁSTUPIŠTĚ", "JÍZDENKA", "VÝHYBKA", "PŘEJEZD"]
        },
        {
          id: "beyond-06", chapter: 3, sublevel: 6, title: "VYHLÍDKA",
          name: "Rozhled do kraje", mapLabel: "Vyhlídka",
          description: "Vystoupej na vyhlídku a podívej se, jak daleko dohlédneš přes krajinu.",
          hint: "Dalekohled, horizont a slunce, které pomalu zapadá.",
          x: 1430, y: 650, labelSide: "above",
          words: ["ROZHLEDNA", "DALEKOHLED", "HORIZONT", "MRAK", "OBZOR", "SLUNCE", "VÍTR", "ZÁPAD"]
        },
        {
          id: "beyond-07", chapter: 3, sublevel: 7, title: "ZŘÍCENINA",
          name: "Staré hradby", mapLabel: "Zřícenina",
          description: "Prozkoumej zbytky starého hradu, projdi kamennou branou a představ si, jak se tu kdysi žilo.",
          hint: "Zřícené zdi, věž, nádvoří a příkop ukrývají dávné příběhy.",
          x: 1370, y: 360, labelSide: "below",
          words: ["ZŘÍCENINA", "HRADBA", "VĚŽ", "BRÁNA", "PŘÍKOP", "KÁMEN", "VAL", "NÁDVOŘÍ"]
        },
        {
          id: "beyond-08", chapter: 3, sublevel: 8, title: "RYBNÍK",
          name: "U hladiny", mapLabel: "Rybník",
          description: "Zastav se u rybníka, pozoruj život pod hladinou i kolem rákosového břehu.",
          hint: "Kapr pod vodou, kachna na hladině a vážka nad leknínem.",
          x: 1170, y: 590, labelSide: "below",
          words: ["RYBNÍK", "KAPR", "RÁKOS", "LEKNÍN", "HLADINA", "KACHNA", "VÁŽKA", "PONTON"]
        },
        {
          id: "beyond-09", chapter: 3, sublevel: 9, title: "TÁBOŘIŠTĚ",
          name: "Noc pod stanem", mapLabel: "Tábořiště",
          description: "Rozbij stan na klidném místě, připrav ohniště a užij si večer pod hvězdami.",
          hint: "Stan, spacák, lucerna a dřevo na večerní oheň.",
          x: 1160, y: 870, labelSide: "above",
          words: ["STAN", "OHEŇ", "KOTLÍK", "SPACÁK", "BATERKA", "TÁBOR", "LUCERNA", "BATOH"]
        },
        {
          id: "beyond-10", chapter: 3, sublevel: 10, title: "FARMA",
          name: "Život na farmě", mapLabel: "Farma",
          description: "Navštiv statek, kde se starají o zvířata, krmí je a ráno vyrážejí za prací.",
          hint: "Ve stáji řehtá kůň, na louce se pase kráva a ovce.",
          x: 1400, y: 840, labelSide: "above",
          words: ["FARMA", "KONĚ", "KRÁVA", "OVCE", "SENO", "STÁJE", "KRMIVO", "FARMÁŘ"]
        },
        {
          id: "beyond-11", chapter: 3, sublevel: 11, title: "MOKŘADY",
          name: "Tůně a rákosí", mapLabel: "Mokřady",
          description: "Vydej se do mokřadní krajiny, kde mezi tůněmi rostou vysoké trávy a hnízdí vodní ptáci.",
          hint: "Čáp, volavka, rákos a měkká půda pod nohama.",
          x: 1045, y: 430, labelSide: "above",
          words: ["MOKŘAD", "ČÁP", "VOLAVKA", "BLÁTO", "RÁKOS", "TŮŇ", "VÁŽKA", "OSTŘICE"]
        },
        {
          id: "beyond-12", chapter: 3, sublevel: 12, title: "LESNÍ CHATA",
          name: "Chata na samotě", mapLabel: "Lesní chata",
          description: "Najdi útulnou chatu na okraji lesa a prohlédni si její okolí i vybavení.",
          hint: "Dřevěná veranda, komín, lavička a teplo z krbu.",
          x: 1440, y: 470, labelSide: "below",
          words: ["CHATA", "KOMÍN", "PRÁH", "DŘEVO", "LAVICE", "VERANDA", "STŘECHA", "KRBEK"]
        }
      ]
    }
  ]
};

// Všechna zastavení mají jedinečné pořadové číslo napříč celou mapou.
window.GAME_LEVELS = window.GAME_MAP.areas
  .flatMap(area => area.levels.map(level => ({
    ...level,
    areaId: area.id,
    areaTitle: area.title,
    areaName: area.name
  })))
  .map((level, index) => ({ ...level, mapNumber: index + 1 }));
