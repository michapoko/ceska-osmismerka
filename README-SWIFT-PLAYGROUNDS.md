# Česká osmisměrka – nativní Swift Playgrounds prototyp

Tento projekt je první nativní klient pro iPad a iPhone. Vzniká vedle stávající webové PWA; webový klient ani jeho produkční větev se tímto commitem nemění.

## Co je v prototypu

- SwiftUI aplikace pro iPad i iPhone, na výšku i na šířku.
- Katalog převzatý z `levels.js`: 7 oblastí, 48 úrovní a 384 slov.
- Generování mřížky 10 × 10, osm směrů a vyhodnocení slov.
- Ovládání tahem prstu i Apple Pencilem.
- Lokální ukládání rozehrané hry.
- Supabase Swift SDK napojené na stejný projekt jako web.
- Stejné RPC kontrakty: `save_game_session` a `submit_level_result`.
- Stejný tvar JSON herního stavu jako web: `board`, `found`, `mistakes`, `lines`, `levelId`, `updatedAt`.
- Přihlášení existujících účtů přes e-mailový OTP kód; veřejné vytváření účtů zůstává zakázané.
- Hostovské přihlášení přes Supabase Anonymous Auth.
- Turnstile výzva se načítá z `native-captcha.html` na doméně používané webovou hrou.

## Otevření na iPadu

1. Po sloučení této větve do `main` otevři repozitář na GitHubu.
2. Stáhni ZIP repozitáře a rozbal jej v aplikaci Soubory.
3. Otevři složku `CeskaOsm ismerka.swiftpm` ve Swift Playgrounds.
4. Při prvním otevření povol stažení balíčku `supabase-swift`.
5. Spusť aplikaci tlačítkem Run.

Alternativně lze projekt spravovat přes Git klienta Working Copy a otevřít dokumentový balíček ve Swift Playgrounds.

## Sdílený backend

- Supabase URL: `https://ntibfmvdvimrrkwtazmx.supabase.co`
- Použit je veřejný publishable key, nikdy service-role/secret key.
- Přihlášení e-mailem předává Turnstile token a nastavuje `shouldCreateUser: false`, stejně jako web.
- Host se přihlašuje přes `signInAnonymously`.
- Uložené relace jsou oddělené podle uživatele a zařízení; načtení hledá poslední cloudovou relaci dané úrovně.
- Dokončení úrovně používá stávající RPC a stejné hodnocení hvězdičkami.

## Důležité poznámky k prvnímu testu

- Větev ještě není nasazena na GitHub Pages. Aby fungovala nativní Turnstile stránka, musí být `native-captcha.html` publikována na existující hostname `michapoko.github.io`; proto se změny zatím neslučují do produkce automaticky.
- Cloudflare Turnstile v WKWebView je nutné ověřit na skutečném iPadu. Pokud poskytovatel challenge embedded webview odmítne, přepneme ověření na systémový webový autentizační tok.
- Swift Playgrounds projekt vyžaduje síťové připojení při prvním stažení Supabase Swift balíčku.
- Tento první prototyp nebyl sestaven ani spuštěn v Swift Playgrounds v této automatizované relaci. Před označením za stabilní vydání je nutné ověřit build na zařízení.
- Skóre na serveru stále používá stávající pravidla webové aplikace. Stejně jako u webu jde o základní validaci, nikoli plnohodnotnou ochranu proti podvádění.
