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
          words: ["JEZEVEC", "LOS", "JEŽEK", "BOBR", "KUNA", "SOVA", "VYDRA", "VČELA"]
        },
        {
          id: "plants-01", chapter: 1, sublevel: 3, title: "ROSTLINY",
          name: "Stromy a květiny", mapLabel: "Rostliny",
          description: "Poznej stromy, mech i květiny, které lemují lesní cestu.",
          hint: "Zelené koruny, měkký mech a květy na slunné mýtině.",
          x: 420, y: 230, labelSide: "below",
          words: ["LÍPA", "BŘÍZA", "SMRK", "DUB", "LIŠEJNÍK", "KAPRADÍ", "KOPRETINA", "FIALKA"]
        },
        {
          id: "water-01", chapter: 1, sublevel: 4, title: "U POTOKA",
          name: "Tajemství potoka", mapLabel: "Potok",
          description: "Sleduj vodu mezi kameny a hledej, co žije na břehu i pod hladinou.",
          hint: "Žbluňkání vody, vážky a tiché tůňky.",
          x: 110, y: 640, labelSide: "above",
          words: ["BROD", "ŽÁBA", "ŠÍDLO", "STULÍK", "KALAMUS", "OKOUN", "OBLÁZEK", "TŮŇ"]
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
          words: ["SÝKORA", "SOJKA", "KOS", "STRAKA", "VLAŠTOVKA", "ČMELÁK", "MOTÝL", "MRAVENEC"]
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
          words: ["FONTÁNA", "HŘIŠTĚ", "ALTÁN", "TRÁVNÍK", "KVĚTINA", "RYBNÍK", "MOSTEK", "STROM"]
        },
        {
          id: "town-05", chapter: 2, sublevel: 5, title: "KULTURA",
          name: "Město příběhů", mapLabel: "Kino",
          description: "Navštiv místa, kde se hraje, vystavuje, čte a poslouchá hudba.",
          hint: "Zhasnou světla, zvedne se opona a začíná představení.",
          x: 970, y: 625, labelSide: "below",
          words: ["DIVADLO", "MUZEUM", "GALERIE", "KONCERT", "HUDBA", "PLAKÁT", "OBRAZ", "JEVIŠTĚ"]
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
          words: ["POLE", "LOUKA", "MEZE", "PŠENICE", "JEČMEN", "STRNIŠTĚ", "TRAKTOR", "BRÁZDA"]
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
          words: ["ZŘÍCENINA", "HRADBA", "VĚŽ", "BRÁNA", "PŘÍKOP", "CIMBUŘÍ", "VAL", "NÁDVOŘÍ"]
        },
        {
          id: "beyond-08", chapter: 3, sublevel: 8, title: "RYBNÍK",
          name: "U hladiny", mapLabel: "Rybník",
          description: "Zastav se u rybníka, pozoruj život pod hladinou i kolem rákosového břehu.",
          hint: "Kapr pod vodou, kachna na hladině a vážka nad leknínem.",
          x: 1170, y: 590, labelSide: "below",
          words: ["HRÁZ", "KAPR", "PUŠKVOREC", "OKŘEHEK", "HLADINA", "KACHNA", "POTÁPNÍK", "PONTON"]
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
          words: ["FARMA", "KONĚ", "KRÁVA", "OVCE", "DOJÍRNA", "STÁJE", "KRMIVO", "FARMÁŘ"]
        },
        {
          id: "beyond-11", chapter: 3, sublevel: 11, title: "MOKŘADY",
          name: "Tůně a rákosí", mapLabel: "Mokřady",
          description: "Vydej se do mokřadní krajiny, kde mezi tůněmi rostou vysoké trávy a hnízdí vodní ptáci.",
          hint: "Čáp, volavka, rákos a měkká půda pod nohama.",
          x: 1045, y: 430, labelSide: "above",
          words: ["MOKŘAD", "ČÁP", "VOLAVKA", "BLÁTO", "TŘTINA", "ČOLEK", "KOMÁR", "OSTŘICE"]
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
    },
    {
      id: "mountains",
      chapter: 4,
      title: "HORY",
      name: "Horské pásmo",
      description: "Šest zastavení v krajině pod horskými štíty, na stezkách, u skal i v zimním sněhu.",
      levels: [
        {
          id: "mountain-01",
          chapter: 4,
          sublevel: 1,
          title: "HORSKÉ ÚDOLÍ",
          name: "Údolí pod vrcholy",
          mapLabel: "Údolí",
          description: "Vydej se do širokého horského údolí, kde z pramenů stéká voda a na svazích se pasou kamzíci.",
          hint: "Vysoké štíty, zelené pastviny a pramen, který nikdy neutichá.",
          words: [
            "ÚDOLÍ",
            "HORA",
            "PRAMEN",
            "PASTVINA",
            "MODŘÍN",
            "MLHA",
            "SUŤ",
            "KAMZÍK"
          ],
          x: 150,
          y: 1065,
          labelSide: "below"
        },
        {
          id: "mountain-02",
          chapter: 4,
          sublevel: 2,
          title: "HORSKÁ VES",
          name: "Vesnice pod horami",
          mapLabel: "Horská ves",
          description: "Projdi malou horskou vesnicí s chalupami, kostelíkem a dvorem, kde se suší seno.",
          hint: "Dřevěné chalupy, stádo na louce a studna u návsi.",
          words: [
            "CHALUPA",
            "KAPLIČKA",
            "STÁDO",
            "OTÝPKA",
            "KOZA",
            "PUMPA",
            "LÁVKA",
            "SENÍK"
          ],
          x: 390,
          y: 1170,
          labelSide: "above"
        },
        {
          id: "mountain-03",
          chapter: 4,
          sublevel: 3,
          title: "HORSKÁ STEZKA",
          name: "Cesta přes hřeben",
          mapLabel: "Stezka",
          description: "Sleduj turistické značky a vystoupej přes horský průsmyk až na hřeben.",
          hint: "Pevné boty, batoh, mapa a správná značka tě dovedou dál.",
          words: [
            "CESTA",
            "TURISTA",
            "KROSNA",
            "HŮL",
            "ZNAČKA",
            "ROZHLED",
            "PRŮSMYK",
            "MAPA"
          ],
          x: 630,
          y: 1065,
          labelSide: "below"
        },
        {
          id: "mountain-04",
          chapter: 4,
          sublevel: 4,
          title: "SKÁLY A SOUTĚSKY",
          name: "Mezi skalními stěnami",
          mapLabel: "Skály",
          description: "Prozkoumej skalní průchody, útesy a balvany, které tu po tisíciletí tvarovala voda a vítr.",
          hint: "Úzká soutěska, strmá stěna a lano pro bezpečný výstup.",
          words: [
            "SKÁLA",
            "ÚTES",
            "SOUTĚSKA",
            "BALVAN",
            "TRHLINA",
            "STĚNA",
            "LANO",
            "HOROLEZEC"
          ],
          x: 870,
          y: 1170,
          labelSide: "above"
        },
        {
          id: "mountain-05",
          chapter: 4,
          sublevel: 5,
          title: "HORSKÉ JEZERO",
          name: "Tiché jezero",
          mapLabel: "Jezero",
          description: "Odpočiň si u horského jezera, jehož hladinu obklopují kameny, rákosí a lesy.",
          hint: "Studená voda, malá loďka a pstruzi pod hladinou.",
          words: [
            "JEZERO",
            "ZRCADLENÍ",
            "LIPAN",
            "BŘEH",
            "LED",
            "SÍTINA",
            "LOĎKA",
            "PRAMICE"
          ],
          x: 1110,
          y: 1065,
          labelSide: "below"
        },
        {
          id: "mountain-06",
          chapter: 4,
          sublevel: 6,
          title: "ZIMNÍ VRCHOL",
          name: "Zima na horách",
          mapLabel: "Zimní vrchol",
          description: "Vystoupej do zimní krajiny, kde sníh pokryl vrcholky, vleky i střechy horských chat.",
          hint: "Vločky, lyže, mráz a teplá kabina lanovky.",
          words: [
            "SNÍH",
            "MRAZ",
            "VLOČKA",
            "SÁŇKY",
            "LYŽE",
            "VLEK",
            "KABINA",
            "SNĚŽNICE"
          ],
          x: 1350,
          y: 1170,
          labelSide: "above"
        }
      ]
    },
    {
      id: "shore",
      chapter: 5,
      title: "VODA A POBŘEŽÍ",
      name: "Od řeky k moři",
      description: "Šest zastavení u řek, jezer, přístavu a mořského pobřeží.",
      levels: [
        {
          id: "shore-01",
          chapter: 5,
          sublevel: 1,
          title: "ŘEKA",
          name: "Podél řeky",
          mapLabel: "Řeka",
          description: "Sleduj proud řeky od klidných meandrů až k peřejím a mostům.",
          hint: "Kánoe na vodě, vydra na břehu a proud mezi kameny.",
          words: [
            "ŘEKA",
            "PROUD",
            "NÁPLAVKA",
            "PEŘEJ",
            "MOST",
            "ONDATRA",
            "KÁNOE",
            "JEZ"
          ],
          x: 150,
          y: 1340,
          labelSide: "below"
        },
        {
          id: "shore-02",
          chapter: 5,
          sublevel: 2,
          title: "VODOPÁD",
          name: "Hřmění vodopádu",
          mapLabel: "Vodopád",
          description: "Najdi místo, kde se voda řítí přes skály a ve vzduchu se třpytí drobné kapky.",
          hint: "Tříšť, duha, pěna a mlha nad padající vodou.",
          words: [
            "VODOPÁD",
            "TŘÍŠŤ",
            "SRÁZ",
            "DUHA",
            "VÝVĚR",
            "KASKÁDA",
            "PĚNA",
            "OPAR"
          ],
          x: 390,
          y: 1450,
          labelSide: "above"
        },
        {
          id: "shore-03",
          chapter: 5,
          sublevel: 3,
          title: "JEZERO",
          name: "Život u jezera",
          mapLabel: "Jezero",
          description: "Obejdi jezero, pozoruj labutě a rybáře a podívej se, co se skrývá na malém ostrově.",
          hint: "Rákosí šumí, loďka míří k ostrovu a na hladině pluje labuť.",
          words: [
            "LAGUNA",
            "OSTROV",
            "PŘELIV",
            "LABUŤ",
            "OROBINEC",
            "ČLUN",
            "RYBÁŘ",
            "MŮSTEK"
          ],
          x: 630,
          y: 1340,
          labelSide: "below"
        },
        {
          id: "shore-04",
          chapter: 5,
          sublevel: 4,
          title: "PŘÍSTAV",
          name: "Lodě v přístavu",
          mapLabel: "Přístav",
          description: "Prohlédni si přístavní mola, kotvy a lodě, které čekají na další plavbu.",
          hint: "Paluba, lana, kapitán a maják, který ukazuje cestu.",
          words: [
            "PŘÍSTAV",
            "LOĎ",
            "MOLO",
            "KOTVA",
            "LANOVÍ",
            "KAPITÁN",
            "PALUBA",
            "MAJÁK"
          ],
          x: 870,
          y: 1450,
          labelSide: "above"
        },
        {
          id: "shore-05",
          chapter: 5,
          sublevel: 5,
          title: "MOŘSKÉ POBŘEŽÍ",
          name: "Na pláži",
          mapLabel: "Pobřeží",
          description: "Projdi se po písečné pláži, hledej mušle a sleduj příliv i odliv.",
          hint: "Racek nad útesem, mušle v písku a maják na obzoru.",
          words: [
            "PLÁŽ",
            "PÍSEK",
            "JEŽOVKA",
            "DUNA",
            "RACEK",
            "PŘÍBOJ",
            "PŘÍLIV",
            "ODLIV"
          ],
          x: 1110,
          y: 1340,
          labelSide: "below"
        },
        {
          id: "shore-06",
          chapter: 5,
          sublevel: 6,
          title: "POD HLADINOU",
          name: "Tajemství moře",
          mapLabel: "Pod hladinou",
          description: "Ponoř se pod hladinu a objev korály, medúzy i obyvatele mořského dna.",
          hint: "Žralok proplouvá kolem korálů a chobotnice se schovává ve skalní štěrbině.",
          words: [
            "KORÁL",
            "MEDÚZA",
            "CHOBOTNICE",
            "ŽRALOK",
            "REJNOK",
            "SASANKA",
            "LASTURA",
            "ŘASA"
          ],
          x: 1350,
          y: 1450,
          labelSide: "above"
        }
      ]
    },
    {
      id: "underground",
      chapter: 6,
      title: "PODZEMÍ",
      name: "Svět pod povrchem",
      description: "Šest zastavení v jeskyních, podzemních tocích, starých dolech a tajemných chodbách.",
      levels: [
        {
          id: "cave-01",
          chapter: 6,
          sublevel: 1,
          title: "JESKYNĚ",
          name: "Vstup do jeskyně",
          mapLabel: "Jeskyně",
          description: "Vstup do chladné jeskyně, kde se světlo ztrácí mezi kamennými stěnami.",
          hint: "Netopýr, kapka vody a úzký vstup do tmy.",
          words: [
            "JESKYNĚ",
            "VSTUP",
            "SUTĚ",
            "TMA",
            "NETOPÝR",
            "KRYSTAL",
            "PRŮSAK",
            "KALUŽ"
          ],
          x: 150,
          y: 1620,
          labelSide: "below"
        },
        {
          id: "cave-02",
          chapter: 6,
          sublevel: 2,
          title: "KRÁPNÍKY",
          name: "Kamenné sloupy",
          mapLabel: "Krápníky",
          description: "Pozoruj krápníkovou výzdobu, kterou voda vytvářela po tisíce let.",
          hint: "Stalaktit visí ze stropu, stalagmit roste od podlahy.",
          words: [
            "KRÁPNÍK",
            "KAPKA",
            "VÁPENEC",
            "SLUJ",
            "STALAKTIT",
            "STALAGMIT",
            "ODKAP",
            "KALCIT"
          ],
          x: 390,
          y: 1730,
          labelSide: "above"
        },
        {
          id: "cave-03",
          chapter: 6,
          sublevel: 3,
          title: "PODZEMNÍ ŘEKA",
          name: "Řeka ve skále",
          mapLabel: "Podzemní řeka",
          description: "Najdi tichý tok, který protéká jeskyní a mizí v úzkém skalním sifonu.",
          hint: "Voda, proud, tůň a ozvěna v kamenné chodbě.",
          words: [
            "PODZEMNÍ",
            "KORYTO",
            "SOUTOK",
            "ZÁVRT",
            "RAFT",
            "PŘÍTOK",
            "VODA",
            "SIFON"
          ],
          x: 630,
          y: 1620,
          labelSide: "below"
        },
        {
          id: "cave-04",
          chapter: 6,
          sublevel: 4,
          title: "STARÝ DŮL",
          name: "V hlubinách dolu",
          mapLabel: "Důl",
          description: "Prozkoumej starou šachtu, vozíky na kolejích a nářadí horníků.",
          hint: "Krumpáč, lucerna a vozík míří do nitra hory.",
          words: [
            "DŮL",
            "RUDA",
            "ŠACHTA",
            "VOZÍK",
            "TRAŤ",
            "HORNÍK",
            "KRUMPÁČ",
            "SVÍTILNA"
          ],
          x: 870,
          y: 1730,
          labelSide: "above"
        },
        {
          id: "cave-05",
          chapter: 6,
          sublevel: 5,
          title: "TUNELY",
          name: "Cesty pod zemí",
          mapLabel: "Tunely",
          description: "Vydej se podzemním tunelem, kde koleje a chodby spojují vzdálená místa.",
          hint: "Portál, světlo na konci tunelu a vlak v podzemí.",
          words: [
            "TUNEL",
            "ŠTOLA",
            "PRAŽCE",
            "PORTÁL",
            "SOUPRAVA",
            "SVĚTLO",
            "OBLOŽENÍ",
            "PRŮDUCH"
          ],
          x: 1110,
          y: 1620,
          labelSide: "below"
        },
        {
          id: "cave-06",
          chapter: 6,
          sublevel: 6,
          title: "PODZEMNÍ TAJEMSTVÍ",
          name: "Tajemná krypta",
          mapLabel: "Krypta",
          description: "Otevři starou kryptu a hledej stopy příběhu ukrytého za kamennými dveřmi.",
          hint: "Klíč, truhla, kostra a tajemství, které čekalo celé věky.",
          words: [
            "KRYPTA",
            "KOSTRA",
            "TRUHLA",
            "KOMORA",
            "ZÁMEK",
            "DVEŘE",
            "TAJEMSTVÍ",
            "KLÍČ"
          ],
          x: 1350,
          y: 1730,
          labelSide: "above"
        }
      ]
    },
    {
      id: "technology",
      chapter: 7,
      title: "TECHNIKA",
      name: "Dílny, stroje a objevy",
      description: "Šest zastavení ve světě nástrojů, staveb, výroby, energie, létání a vědeckého bádání.",
      levels: [
        {
          id: "tech-01",
          chapter: 7,
          sublevel: 1,
          title: "DÍLNA",
          name: "V šikovné dílně",
          mapLabel: "Dílna",
          description: "Vstup do dílny plné nářadí, součástek a pracovních stolů.",
          hint: "Kladivo, pila, šroub a svěrák čekají na svého kutila.",
          words: [
            "DÍLNA",
            "KLADIVO",
            "PILA",
            "ŠROUB",
            "MATICE",
            "VRTAČKA",
            "ŠROUBOVÁK",
            "SVĚRÁK"
          ],
          x: 150,
          y: 1900,
          labelSide: "below"
        },
        {
          id: "tech-02",
          chapter: 7,
          sublevel: 2,
          title: "STAVENIŠTĚ",
          name: "Roste nová stavba",
          mapLabel: "Staveniště",
          description: "Podívej se, jak se staví dům: od výkopu a základů až po střechu.",
          hint: "Jeřáb zvedá materiál, dělníci staví z cihel a betonu.",
          words: [
            "STAVBA",
            "JEŘÁB",
            "HELMA",
            "CIHLA",
            "MALTA",
            "BETON",
            "LEŠENÍ",
            "VÝKOP"
          ],
          x: 390,
          y: 2010,
          labelSide: "above"
        },
        {
          id: "tech-03",
          chapter: 7,
          sublevel: 3,
          title: "TOVÁRNA",
          name: "Uvnitř továrny",
          mapLabel: "Továrna",
          description: "Prozkoumej výrobní halu, kde stroje a roboti pomáhají vyrábět nové věci.",
          hint: "Dopravní pás, motor, robot a dělník v plném provozu.",
          words: [
            "TOVÁRNA",
            "PÁS",
            "ROBOT",
            "STROJ",
            "VÝROBA",
            "MOTOR",
            "SKLAD",
            "DĚLNÍK"
          ],
          x: 470,
          y: 2035,
          labelSide: "below"
        },
        {
          id: "tech-04",
          chapter: 7,
          sublevel: 4,
          title: "ELEKTRÁRNA",
          name: "Síla energie",
          mapLabel: "Elektrárna",
          description: "Vydej se mezi turbíny, rozvodny a kabely, které přivádějí energii do měst.",
          hint: "Napětí, proud, turbína a větrník vyrábějí energii.",
          words: [
            "ENERGIE",
            "TURBÍNA",
            "KABEL",
            "NAPĚTÍ",
            "VÝKON",
            "PANEL",
            "VĚTRNÍK",
            "ROZVODNA"
          ],
          x: 710,
          y: 2010,
          labelSide: "above"
        },
        {
          id: "tech-05",
          chapter: 7,
          sublevel: 5,
          title: "LETIŠTĚ",
          name: "Letištní ruch",
          mapLabel: "Letiště",
          description: "Sleduj provoz na letišti, kde se letadla připravují k odletu a přistání.",
          hint: "Pilot, hangár, terminál a dlouhá přistávací dráha.",
          words: [
            "LETADLO",
            "PILOT",
            "DRÁHA",
            "HANGÁR",
            "KŘÍDLO",
            "TERMINÁL",
            "ODLET",
            "PŘÍLET"
          ],
          x: 1030,
          y: 1900,
          labelSide: "below"
        },
        {
          id: "tech-06",
          chapter: 7,
          sublevel: 6,
          title: "LABORATOŘ",
          name: "Vědecké objevy",
          mapLabel: "Laboratoř",
          description: "Nahlédni do laboratoře, kde se zkoumají vzorky, atomy a nové objevy.",
          hint: "Mikroskop, zkumavka a pokus, který může přinést nový objev.",
          words: [
            "VĚDEC",
            "POKUS",
            "MIKROSKOP",
            "ZKUMAVKA",
            "VZOREK",
            "LUPA",
            "ATOM",
            "OBJEV"
          ],
          x: 1445,
          y: 2165,
          labelSide: "below"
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
