# Setup cloudových účtů – Česká osmisměrka

## Aktuální stav projektu
- Supabase projekt **ceska-osmismerka** už byl vytvořen v organizaci **michapoko**.
- Project ref: `ntibfmvdvimrrkwtazmx`.
- Region: Frankfurt / Central EU, `eu-central-1`.
- Organizace je na plánu Free; cena za vytvoření projektu byla potvrzena jako **0 USD/měsíc**. Případné další účtované služby nebo limity je nutné sledovat v dashboardu.
- Databázové schéma a následné migrace jsou nasazeny: `initial_game_schema`, `restrict_private_schema_access`, `grant_minimal_private_rpc_access`, `tighten_rpc_execute_privileges`, `restore_invoker_rpc_wrappers`, `add_recent_auth_session_check_for_deletion`, `allow_multiple_word_search_levels`, `add_own_level_results_rpc`, `add_animals_sublevel`, `add_town_and_outskirts_levels`.
- RLS je zapnuté pro všechny tři datové tabulky.
- Webová konfigurace obsahuje Project URL, veřejný publishable key a Turnstile Sitekey. `accountsEnabled: true` je zapnuté pro přihlášení pouze ručně vytvořených testerů; veřejné registrace jsou v Supabase vypnuté.


## Uzavřený testovací režim – účty pouze na pozvání
- Veřejné vytváření účtů v klientovi je odstraněno. Úvodní obrazovka nabízí pouze přihlášení; požadavek na e-mailový OTP kód vždy posílá `shouldCreateUser: false`, takže aplikace sama nikdy nezaloží nový Auth účet.
- Nového testera přidá správce ručně v Supabase Dashboard → Authentication → Users → Add user → Create new user. Doporučené je potvrdit e-mail při vytvoření účtu. Po prvním přihlášení tester doplní herní přezdívku a vlastní potvrzení věku 15+; tím se založí pouze jeho aplikační profil, nikoli Auth účet.
- Správce potvrdil v Supabase Authentication → Sign In / Providers → User Signups, že **Allow new users to sign up = OFF**, a kliknutím na Save changes nastavení uložil.
- `supabase-config.js` nyní má `accountsEnabled: true`; aplikace nabízí přihlášení pouze existujících uživatelů. Požadavek na OTP kód volá `signInWithOtp` výslovně s `shouldCreateUser: false`.
- Supabase Auth ponechává **Confirm email = ON**. Ručně založené tester účty musí mít potvrzenou e-mailovou adresu, aby se mohly přihlásit.
- Dashboard změna proběhla ručně ve správě Supabase; Management API přístup k Auth konfiguraci nebyl v této relaci dostupný.

## Co už existuje
- `index.html`: úvodní menu, host režim a UI pro OTP účet, přihlášení, žebříček a relace z jiných zařízení.
- `supabase-config.js`: Project URL a publishable key; cloudové přihlášení je zapnuté pouze pro ručně založené tester účty.
- `supabase/schema.sql`: aktuální zdrojový snapshot tabulek, RLS, privátních helperů a veřejných RPC wrapperů. Wrappery používají `SECURITY INVOKER`; klientské role mají úzce omezený přístup k helperům ve schématu `private`. Schéma `private` musí zůstat mimo Data API → Exposed schemas.
- `supabase/functions/delete-account/index.ts`: serverový endpoint pro smazání účtu. Je nasazen v Supabase jako `delete-account`, stav `ACTIVE`, verze 2, `verify_jwt = true`. Používá `@supabase/server`, ověřuje vlastníka účtu a stáří konkrétní Auth session do 10 minut.
- `privacy.html`: aktuální pracovní informace o zpracování osobních údajů, aktualizované 15. 12. 2026; obsahuje konkrétní dodavatele a skutečné funkce aplikace. Před veřejným spuštěním vyžaduje doplnění identifikačních údajů správce, ověření smluv dodavatelů a právní kontrolu.

## Zbývající kroky před veřejným spuštěním
1. Ověřit e-mailové OTP end-to-end. Pro nové/nepotvrzené adresy Supabase používá šablonu **Confirm signup**, pro již potvrzené adresy **Magic link**. V obou šablonách musí být použito `{{ .Token }}` a nesmí v nich zůstat odkaz `{{ .ConfirmationURL }}`. Aplikace výslovně předává `emailRedirectTo = https://michapoko.github.io/ceska-osmismerka/`. Supabase účet `michapoko@gmail.com` je už potvrzený, ale při prvním pokusu se nestihl vytvořit hráčský profil; nová verze umí profil dokončit po přihlášení.
2. V Supabase **Data API → Exposed schemas** ověřit, že schéma `private` není vystavené. Klientské role mají úzce omezený databázový přístup k helperům ve schématu `private` kvůli volání `SECURITY INVOKER` wrapperů; přímé REST vystavení interních helperů není zamýšlené.
3. Identita správce Michal Pokorský, kontaktní e-mail a datum revize 14. 12. 2026 jsou doplněny do `privacy.html`. Byla stanovena navržená retenční doba 3 měsíců od poslední aktivity cloudového účtu. Automatický výmaz po této době ale zatím není implementován ani naplánován; před aktivací účtů je nutné jej dokončit a otestovat. Právní text zůstává pracovním návrhem.
4. Ověřit a zdokumentovat DPA, subdodavatele, zálohy, logy a případné mezinárodní přenosy u GitHub Pages, Supabase, Cloudflare a esm.sh. U současného osobního Gmailu Google DPA neposkytuje; evidovat jej jako samostatného poskytovatele podle spotřebitelských podmínek, případně jej před veřejným provozem nahradit poskytovatelem transakčních e-mailů s DPA.
5. Na novém testovacím účtu ještě otestovat dokončení celé úrovně, zápis výsledku do `level_results`, dobrovolné zapnutí a vypnutí žebříčku a promítnutí změn do veřejného žebříčku.
6. Před veřejným žebříčkem rozhodnout, zda je přijatelné základní ověřování skóre. Současná serverová funkce přijímá počet chyb od klienta; pro soutěžní žebříček je potřeba ověřovat dokončení hry/serverové řešení, jinak lze skóre podvrhnout.
7. Zvážit lokální zabalení knihovny Supabase JS místo načítání z externího CDN `esm.sh`, aby se při otevření účtových funkcí omezilo předání technických údajů dalšímu poskytovateli.
8. Před případným veřejným spuštěním znovu posoudit právní a provozní připravenost, ochranu proti podvržení skóre a kompletní testy; režim ručně pozvaných testerů ponechat s `accountsEnabled: true` a serverovým `Allow new users to sign up = OFF`.

## Bezpečnostní a provozní poznámky
- Klientská integrace Cloudflare Turnstile je připravená: aplikace načte widget podle veřejného Sitekey a předá token do `signInWithOtp({ options: { captchaToken } })`. Majitel potvrdil zapnutí serverové CAPTCHA ochrany v Supabase a vložení Turnstile Secret key; samotnou tajnou hodnotu nelze nezávisle přečíst.
- Turnstile používá hostname `michapoko.github.io` (bez protokolu a cesty). Token má platnost 5 minut a lze ho použít jen jednou; Supabase Auth jej ověřuje proti secretu poskytovatele.
- Věk 15+ je v aplikaci samostatné prohlášení; není to nezávislé ověření věku.
- Veřejný žebříček je samostatný opt-in; výchozí hodnota je false. E-mail se do žebříčku nevrací.
- Herní relace jsou oddělené per zařízení; načtení relace z dalšího zařízení vytvoří novou relaci, aby souběžné hraní nepřepisovalo původní.
- Skóre z klienta je zatím základně validováno, nikoli odolné proti sofistikovanému podvádění. Pro soutěžní veřejnou verzi bude vhodné serverové ověřování puzzle seedů a řešení.
- Tlačítko pro smazání účtu volá nasazenou funkci `delete-account` v2. Funkce ověřuje konkrétní JWT session proti `auth.sessions` a požaduje její vznik v posledních 10 minutách; potom odvolá obnovovací relace a odstraní uživatele. FK k profilu, relacím a výsledkům mají `ON DELETE CASCADE`. Dne 14. 12. 2026 proběhl úspěšný end-to-end výmaz účtu: následná kontrola vrátila nulu pro `auth.users`, `auth.identities`, `auth.sessions`, `profiles`, `game_sessions` i `level_results`.
- Retenční pravidlo pro cloudové účty: automatické smazání po 3 měsících bez přihlášení nebo skutečného použití cloudových funkcí (uložení/načtení hry, odeslání výsledku, změna nastavení). Automatický plánovač zatím není aktivní; při kontrole databáze dne 14. 12. 2026 nebylo nainstalováno rozšíření `pg_cron` a nebyla nalezena žádná cron úloha. Před zapnutím účtů je nutné doplnit a otestovat bezpečný automatický výmaz Auth uživatele a navázaných dat.
- Aktuální živý audit z 15. 12. 2026: Supabase Free hlásí warning `Leaked Password Protection Disabled`. Funkce ochrany proti uniklým heslům je podle aktuální dokumentace dostupná až od plánu Pro; na Free ji nelze zapnout. Aplikace používá e-mailové OTP, nikoli hesla, takže tento warning není přímým slabým místem používané metody přihlášení. Zůstává informační nález `RLS Enabled No Policy` u `level_results`, což je záměrné: `authenticated` nemá k tabulce přímé SELECT oprávnění a výsledky se čtou přes RPC.
- Právní text je návrh, nikoli právní stanovisko.

## Region a dodavatelé
- Hlavní databáze a Auth služba projektu jsou hostované v zvoleném regionu Frankfurt, `eu-central-1`.
- Region je kontrola umístění primárních dat, nikoli automatická záruka souladu s GDPR. Prověř DPA, zálohy, logy, subdodavatele a mezinárodní přenosy.
- Knihovna Supabase JS se nyní načítá z esm.sh až po otevření účtových funkcí. Pokud chceme minimalizovat dalšího příjemce IP adresy, můžeme ji v další iteraci zabalit přímo do statických souborů aplikace.

## Stav ověření
- Majitel potvrdil, že SMTP používá běžný osobní účet Gmail (nikoli Google Workspace). SMTP, URL konfigurace a obě OTP šablony byly potvrzeny jako upravené. Testovací e-mailový OTP kód byl doručen, účet se podařilo ověřit a dokončit hráčský profil. Veřejná dokumentace Google potvrzuje, že pro spotřebitelský Gmail není k dispozici DPA a Google nevystupuje jako zpracovatel; tento smluvní limit je nyní výslovně uveden i v privacy.html.
- Cloudflare Turnstile se úspěšně vykreslil v UI a vrátil token. První registrační e-mail obsahoval potvrzovací odkaz a návrat skončil na kořenové adrese GitHub Pages s `otp_expired`. V aplikaci je nyní explicitní `emailRedirectTo`; majitel potvrdil úpravu šablon Confirm signup a Magic link na `{{ .Token }}`.
- Databázové FK `profiles`, `game_sessions` a `level_results` odkazují na `auth.users` s `ON DELETE CASCADE`.
- V projektu je nasazena funkce `delete-account` (ACTIVE, verze 2, JWT verification zapnuto). Celý tok mazání byl otestován na účtu Michapoko a následný SQL audit potvrdil nulové záznamy ve všech navázaných tabulkách.

## Opravy klientské aplikace
- Auth klient ukládá session do localStorage pod stabilním klíčem `sb-ntibfmvdvimrrkwtazmx-auth-token`, má zapnutý auto refresh a reaguje na `INITIAL_SESSION`, `SIGNED_IN`, `TOKEN_REFRESHED` a `SIGNED_OUT`.
- Start aplikace čeká na obnovení session před zobrazením přihlašovací nabídky. Přihlášeného uživatele obnoví bez dalšího e-mailového OTP.
- Nastavení účtu má opravené HTML a skutečná tlačítka Uložit, Odhlásit a Trvale smazat účet; destruktivní akce je vizuálně oddělená a vyžaduje potvrzení.
- Po obnovení relace se porovná lokální postup účtu s cloudovými relacemi stejné úrovně. Na novém zařízení se automaticky načte nejpokročilejší cloudová kopie (nejprve počet nalezených slov, poté méně chyb, pak poslední aktualizace). Vytvoří se nová session ID pro toto zařízení, aby souběžné hraní nepřepisovalo původní relaci.

## Aktuální technický stav databáze
- Interní helper `private.is_auth_session_recent` ověřuje shodu user ID a session ID v `auth.sessions` a stáří relace do 10 minut. Veřejný RPC wrapper `public.is_auth_session_recent` je dostupný pouze roli `service_role`; `anon` ani `authenticated` jej spustit nemohou.
- Poslední audit ověřil: anonymní role nemůže spustit registrační RPC; role `authenticated` může volat registrační, profilové a herní RPC; anonymní i přihlášená role mohou volat pouze úzce omezený veřejný žebříček z veřejných RPC.
- Pro `SECURITY INVOKER` wrappery mají klientské role `USAGE` na schématu `private` a cílené `EXECUTE` granty na nezbytných helper funkcích. Proto je zásadní, aby `private` nebylo v Data API → Exposed schemas.
- Test `public.get_public_leaderboard()` proběhl a v prázdné databázi vrátil prázdný seznam.
- Supabase linter je živý a může se měnit; viz nejnovější sekce „Živý technický audit – 15. 12. 2026“. Starší stav bez warningů není aktuální.

## Stav po testu
`supabase-config.js` má `accountsEnabled: true` pro režim ručně pozvaných testerů. Veřejná registrace zůstává v Supabase Auth vypnutá a klient posílá OTP požadavek s `shouldCreateUser: false`. Hostovské hraní zůstává dostupné. Service Worker používá cache `ceska-osmismerka-v40`.

## Veřejné spuštění
Současný režim je určen pouze pro ručně vytvořené testery. Veřejné registrace ponech vypnuté. Před otevřením aplikace veřejnosti dokonči end-to-end testy, ověř vystavená schémata, retenční lhůty, identifikaci správce a právní kontrolu informace o soukromí.


## Mapa hry – sedm oblastí a 48 úrovní
- Katalog všech oblastí a úrovní je sdílený v `levels.js`; používá jej herní obrazovka i samostatná stránka `mapa.html`.
- Mapa má **7 oblastí a 48 osmisměrek (384 slov)**. Původní tři oblasti i všech 24 původních ID zůstávají beze změny:
  - **Příroda – Les na okraji města (6):** Lesní stezka (`forest-01`), Zvířata (`animals-01`), Rostliny (`plants-01`), Potok (`water-01`), Lesní plody (`berries-01`), Ptáci a hmyz (`birds-01`).
  - **Město – Ulice, náměstí a parky (6):** Náměstí (`town-01`), Obchody (`town-02`), Doprava (`town-03`), Městský park (`town-04`), Kultura (`town-05`), Škola (`town-06`).
  - **Za městem – Vesnice, pole a kopce (12):** Pole a louky (`beyond-01`), Vesnice (`beyond-02`), Kopce (`beyond-03`), Sad (`beyond-04`), Nádraží (`beyond-05`), Vyhlídka (`beyond-06`), Zřícenina (`beyond-07`), Rybník (`beyond-08`), Tábořiště (`beyond-09`), Farma (`beyond-10`), Mokřady (`beyond-11`), Lesní chata (`beyond-12`).
  - **Hory (6):** Horské údolí, Horská ves, Horská stezka, Skály a soutěsky, Horské jezero, Zimní vrchol (`mountain-01`–`mountain-06`).
  - **Voda a pobřeží (6):** Řeka, Vodopád, Jezero, Přístav, Mořské pobřeží, Pod hladinou (`shore-01`–`shore-06`).
  - **Podzemí (6):** Jeskyně, Krápníky, Podzemní řeka, Starý důl, Tunely, Podzemní tajemství (`cave-01`–`cave-06`).
  - **Technika (6):** Dílna, Staveniště, Továrna, Elektrárna, Letiště, Laboratoř (`tech-01`–`tech-06`).
- Každá úroveň má vlastní 10×10 mřížku, osm hledaných slov a vlastní lokální i cloudový postup. Nové kapitoly používají čísla 4–7 a jejich zastavení dostávají globální mapová čísla 25–48.
- `mapa.html` zůstává jediným souvislým plánem; čtyři nové krajiny jsou dokreslené pod původní částí mapy. Všech 48 bodů se vykresluje dynamicky z katalogu.
- Výběr místa spouští `index.html?level=<id>`; lokální stav, cloudové relace, hvězdičky a žebříček používají ID úrovní.
- Databázové RPC `save_game_session` a `submit_level_result` povolují všech 48 aktuálních ID a ponechávají čtyři starší kompatibilní ID (`city-01`, `kitchen-01`, `sea-01`, `mountains-01`).
- Service worker používá cache `ceska-osmismerka-v40`.

## Audit ochrany osobních údajů – 15. 12. 2026
### Ověřeno ve zdrojovém kódu
- privacy.html je zveřejněný statický dokument a je zahrnutý v seznamu souborů Service Worker cache.
- Hra bez účtu ukládá postup do localStorage; cloudový Auth klient ukládá přihlašovací relaci do localStorage pod klíčem sb-ntibfmvdvimrrkwtazmx-auth-token.
- Supabase JS se při otevření cloudových funkcí dynamicky načítá z https://esm.sh/@supabase/supabase-js@2.120.0. Verze je nyní přesně připnutá; esm.sh zůstává externím CDN a příjemcem technického síťového požadavku. Dlouhodobé doporučení: knihovnu lokálně zabalit do aplikace.
- Přihlašovací formulář načítá Cloudflare Turnstile. Kód aplikace předává CAPTCHA token do Supabase Auth při žádosti o OTP.
- Přihlašování používá shouldCreateUser: false; klient tedy nezakládá nové Auth účty. Profil vyžaduje přezdívku a vlastní potvrzení věku alespoň 15 let. Souhlas s veřejným žebříčkem je samostatný a nepovinný.
- GitHub Pages je hostitel statické aplikace. GitHub uvádí, že při návštěvě Pages zaznamenává IP adresu návštěvníka pro bezpečnostní účely.
- Veřejný žebříček zobrazuje pouze přezdívku a skóre hráčů, kteří zapnuli opt-in; e-mail se do žebříčku neposílá.
- Service Worker ukládá do cache i privacy.html; při změně dokumentu je proto důležité zvýšit verzi cache. Aktuální verze v sw.js je ceska-osmismerka-v40.

### Ověřeno ve veřejné dokumentaci dodavatelů
- Supabase potvrzuje, že vybraný region pokrývá primární databázi, Auth a databázové zálohy, ale provozní metadata, logy, telemetrie a podpora mohou být zpracovávány i mimo tento region. Pro relevantní mezinárodní přenosy uvádí SCC v DPA.
- Supabase DPA uvádí pro systémové logy po události smazání projektu nebo zákaznického účtu možnost uchování nejvýše 365 dní. Toto ustanovení se nesmí zaměňovat za retenční dobu jednotlivého hráčského účtu.
- Projekt je podle dřívějšího záznamu na plánu Supabase Free. Aktuální dokumentace Supabase uvádí automatické denní zálohy pro Pro, Team a Enterprise; pro Free doporučuje vlastní pravidelné exporty. Je třeba ověřit aktuální plán v Dashboardu a rozhodnout o pravidelném exportu.
- GitHub Pages při návštěvě zaznamenává IP adresu pro bezpečnostní účely.
- Cloudflare Turnstile zpracovává signály jako IP adresa, TLS fingerprint, User-Agent a Sitekey/origin. Cloudflare uvádí dvojí roli: zpracovatel při zabezpečení webu a samostatný správce při zlepšování detekce botů.
- Majitel potvrdil, že SMTP používá běžný osobní účet Gmail, nikoli Google Workspace. Google výslovně uvádí, že pro spotřebitelský Gmail neposkytuje DPA a nevystupuje jako zpracovatel; služba se řídí spotřebitelskými Podmínkami služby a Zásadami ochrany soukromí Google. Pro uživatele v EHP je poskytovatelem spotřebitelských služeb Google Ireland Limited; konkrétní smluvní entita se řídí zemí přiřazenou ke Google účtu. Pro tento účet tedy nelze tvrdit, že je uzavřena DPA. Před veřejným spuštěním je nutné rozhodnout, zda osobní Gmail ponechat pouze pro uzavřené testování, nebo přejít na transakčního poskytovatele e-mailů s odpovídajícími zpracovatelskými podmínkami.

### Otevřené body – vyžadují přístup správce nebo rozhodnutí majitele
1. Typ SMTP účtu je potvrzen: běžný osobní Gmail. Zbývá ověřit konkrétní bezpečnostní nastavení Google účtu (zejména dvoufázové ověření, způsob SMTP autentizace a případné aplikační heslo); nikdy nevkládat heslo ani tajné údaje do repozitáře. Pro veřejný provoz zvážit přechod na transakční e-mailovou službu, která nabízí DPA a vhodné smluvní podmínky.
2. V Supabase Dashboard ověřit plán, DPA, aktuální seznam subprocesorů, nastavení regionu a skutečnou konfiguraci záloh/logů. U Free nastavit pravidelný export databáze mimo Supabase, pokud je požadována obnova po chybě.
3. V Cloudflare ověřit přijetí DPA, účet/typ plánu, nastavení Turnstile a aktuální subprocesory. Samotná veřejná dokumentace neprokazuje, že správce konkrétní DPA přijal.
4. U GitHub ověřit, jaké smluvní podmínky a případné DPA se vztahují na osobní účet a GitHub Pages; veřejná dokumentace potvrzuje bezpečnostní logování IP, nikoli konkrétní retenční dobu těchto logů pro tento web.
5. U esm.sh není z projektových podkladů doloženo smluvní DPA ani přesná retenční doba technických požadavků. Preferované řešení je přestat načítat knihovnu z externího CDN a přibalit ji lokálně.
6. Doplnit kontaktní údaje správce tak, aby hráč mohl správce jednoznačně identifikovat a kontaktovat. V repozitáři je doloženo jméno Michal Pokorský a e-mail michapoko@gmail.com; adresa a případné IČO doloženy nejsou a nesmějí se domýšlet.
7. Automatické mazání cloudových účtů po 3 měsících neaktivity není implementováno. V privacy notice se proto nesmí prezentovat jako aktivní pravidlo. Rozhodnout, zda se tato funkce implementuje, nebo zda se ponechá mazání na žádost hráče.
8. Před veřejným spuštěním právně posoudit právní základ účtu, bezpečnostní zpracování, žebříčkový souhlas, věkovou hranici a informační povinnosti.
9. Zvážit serverové ověřování herních výsledků před otevřením soutěžního veřejného žebříčku; současné skóre vychází z hodnot zaslaných klientem a není odolné proti podvržení.

### Poznámka k rozsahu ověření
Veřejné webové dokumenty dodavatelů byly ověřeny, ale nebyl potvrzen obsah soukromých smluv, administrátorských nastavení ani přijetí DPA na konkrétních účtech projektu. Tyto body zůstávají otevřené, dokud je majitel nepotvrdí v příslušných Dashboardech nebo smluvních dokumentech.

## Živý technický audit – 15. 12. 2026

### Ověřeno přímo v Supabase
- Projekt `ceska-osmismerka` (`ntibfmvdvimrrkwtazmx`) je `ACTIVE_HEALTHY`, region `eu-central-1` (Frankfurt), organizace `michapoko` má plán **Free**. Databáze běží na PostgreSQL `17.12.0.002`.
- Aktuální historie databázových migrací obsahuje 14 položek. Dne 15. 12. 2026 byla živě aplikována migrace `20261215062502_restore_profile_select_own_policy`; SQL soubor je uložen v `supabase/migrations/`.
- Při auditu se zjistilo, že živá databáze neměla RLS politiku `profile_select_own`, přestože ji očekával zdrojový snapshot `supabase/schema.sql` a klient ji potřebuje pro načtení profilu. Ověřovací dotaz pod rolí `authenticated` před opravou vrátil nula vlastních profilů. Po doplnění politiky tentýž test vrátil právě jeden vlastní profil a nula cizích profilů. Politika dovoluje SELECT pouze tam, kde `auth.uid() = profiles.id`.
- Aktuální Supabase Issues/Advisors po opravě hlásí:
  - warning `Leaked Password Protection Disabled`;
  - info `RLS Enabled No Policy` pouze u `public.level_results`.
- `public.level_results` má RLS zapnuté, ale bez policy; role `authenticated` nemá ani přímé SELECT oprávnění. Přístup k vlastním výsledkům je navržen přes RPC `get_my_level_results`; veřejný žebříček přes `get_public_leaderboard` vrací pouze přezdívky a souhrnné skóre účtů s opt-in.
- `public.profiles` má SELECT grant pro `authenticated` a politiku `profile_select_own`; anonymní role nemá SELECT grant. `public.game_sessions` má SELECT grant pro `authenticated` a politiku `sessions_select_own`.
- Implementace interních funkcí ve schématu `private` používá `SECURITY DEFINER` s prázdným `search_path`; funkce, které pracují s účtem, ověřují `auth.uid()`. Veřejné RPC wrappery jsou `SECURITY INVOKER`. Schéma `private` má USAGE pro `anon` a `authenticated`, protože wrappery volají úzce povolené helpery. Je zásadní ověřit v Dashboardu, že `private` není v Data API → Exposed schemas; SQL audit toto nastavení zcela nepotvrdil.
- Edge Function `delete-account` je aktivní, verze 2, `verify_jwt=true`. Zdroj kontroluje přihlášeného uživatele, konkrétní session a její stáří do 600 sekund, poté globálně odvolává refresh relace a maže Auth uživatele. Historický end-to-end test výmazu je zaznamenán výše.
- Rozšíření `pg_cron` je v nabídce dostupných rozšíření, ale není nainstalováno (`pg_extension` neobsahuje `pg_cron`); neexistuje tedy aktivní databázový plánovač pro automatické mazání účtů.
- Security Advisor má po opravě profilu jeden warning a jeden info nález. Stav se může měnit; před veřejným spuštěním jej znovu načíst.

### Dostupnost a zálohování na plánu Free
- Supabase Free neposkytuje automatické denní databázové zálohy. Oficiální dokumentace doporučuje pravidelný export pomocí Supabase CLI a uložení kopie mimo Supabase. Před veřejným spuštěním musí být stanoven a otestován konkrétní postup zálohy a obnovy; samotný SQL snapshot v repozitáři neobsahuje aktuální hráčská data ani Auth účty.
- Free projekty mohou být automaticky pozastaveny při nízké aktivitě během sedmidenního období. Projekt je nyní aktivní, ale pro dlouhodobý provoz je nutné počítat s možným pozastavením a kontrolovat e-mailová upozornění správce.
- Databázový export sám o sobě nezálohuje veškerou konfiguraci projektu, Auth nastavení, Edge Functions ani případné soubory v Supabase Storage. Tyto části je nutné evidovat a zálohovat samostatně podle aktuální dokumentace.

### Omezení plánu Free a warning ochrany hesel
- Aktuální dokumentace Supabase uvádí, že Leaked Password Protection je dostupná až na plánu Pro a vyšším. Na současném Free plánu tedy tento warning nelze odstranit nastavením v Dashboardu.
- Aplikace používá OTP přes e-mail a nepoužívá heslové přihlášení. Warning proto není přímou slabinou aktuálního OTP toku; není důvod upgradovat plán pouze kvůli této funkci. Pokud se někdy přidá heslové přihlašování, je nutné znovu posoudit upgrade a ochranu hesel.

### Výsledky a žebříček – známé omezení
- RPC `submit_level_result(p_level_id, p_mistakes)` aktuálně kontroluje povolené ID úrovně a rozsah chyb, ale nedokazuje, že hráč skutečně vyřešil mřížku, a nedokáže nezávisle ověřit klientem odeslaný počet chybných tahů.
- Přihlášený uživatel může RPC zavolat přímo mimo UI a pokusit se zapsat falešný výsledek. Veřejný žebříček proto není odolný proti podvržení a nesmí být prezentován jako soutěžní systém s ověřeným skóre.
- Před veřejným soutěžním provozem je nutné doplnit serverem řízené herní relace a ověřování tahů/skóre, nebo do té doby veřejný žebříček vypnout. Samotné ověření, že slova leží v klientem zaslané mřížce, by nebylo dostatečnou ochranou, protože klient může mřížku zfalšovat.

### Otevřené administrátorské kontroly
1. V Supabase Dashboard potvrdit, že Data API → Exposed schemas obsahuje pouze zamýšlená schémata a **neobsahuje `private`**.
2. V Authentication → Sign In / Providers ověřit `Allow new users to sign up = OFF`, `Confirm email = ON`, OTP expiraci nejvýše 3600 sekund a nastavení rate limits. Veřejná dokumentace doporučuje OTP/link expiraci do jedné hodiny.
3. V Database → Settings ověřit SSL Enforcement a zvážit Network Restrictions; ověřit MFA pro účet správce a GitHub účet s administrátorským přístupem.
4. Rozhodnout, zda se ponechá osobní Gmail pouze pro uzavřené testování, nebo se před veřejným spuštěním nahradí transakčním e-mailovým poskytovatelem s DPA.
5. Rozhodnutí majitele z 15. 12. 2026: automatické mazání účtů podle neaktivity se nezavádí. Účty zůstávají aktivní, dokud uživatel nepožádá o výmaz (s výjimkou případů, kdy výmaz vyžaduje právní předpis).
6. Rozhodnutí majitele z 15. 12. 2026: žebříček zůstává prozatím aktivní jako neověřený rekreační žebříček. Serverové ověřování je evidováno v GitHub issue #2.
7. Připravit pravidelný šifrovaný export databáze mimo Supabase; plán Free nemá automatické denní zálohy zahrnuté stejně jako placené plány.
8. Ověřit bezpečnostní nastavení Google účtu používaného pro SMTP a nikdy neukládat aplikační heslo do repozitáře.
9. Zdroj Edge Function `delete-account` používá import `npm:@supabase/server@1.10.0` (přesně připnutá verze). Před další úpravou/deployem připnout konkrétní ověřené vydání a funkci otestovat na vyhrazeném testovacím účtu.



## Rozhodnutí a změny – 15. 12. 2026
- Majitel rozhodl, že účty zůstávají aktivní po dobu existence účtu a nebudou automaticky mazány po třech měsících neaktivity. Výmaz probíhá na žádost uživatele; automatický plánovač mazání se nezavádí.
- Veřejný žebříček zůstává prozatím aktivní jako rekreační, neověřený žebříček. Zabezpečení serverovým ověřováním výsledků je evidováno v GitHub issue #2: https://github.com/michapoko/ceska-osmismerka/issues/2.
- Edge Function `delete-account` byla připravena k přesnému pinování závislosti `npm:@supabase/server@1.10.0`; po nasazení ověřit stav a bezpečné odmítnutí neautentizovaného požadavku. Skutečné smazání účtu se při tomto ověření neprovádí.
- Service Worker cache byla zvýšena na `ceska-osmismerka-v40`, aby se změněné zásady ochrany osobních údajů dostaly i do klientů s předchozí cache.
