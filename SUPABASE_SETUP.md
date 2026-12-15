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
- `privacy.html`: pracovní návrh informace o zpracování údajů; před zveřejněním musí být doplněn a právně zkontrolován.

## Zbývající kroky před veřejným spuštěním
1. Ověřit e-mailové OTP end-to-end. Pro nové/nepotvrzené adresy Supabase používá šablonu **Confirm signup**, pro již potvrzené adresy **Magic link**. V obou šablonách musí být použito `{{ .Token }}` a nesmí v nich zůstat odkaz `{{ .ConfirmationURL }}`. Aplikace výslovně předává `emailRedirectTo = https://michapoko.github.io/ceska-osmismerka/`. Supabase účet `michapoko@gmail.com` je už potvrzený, ale při prvním pokusu se nestihl vytvořit hráčský profil; nová verze umí profil dokončit po přihlášení.
2. V Supabase **Data API → Exposed schemas** ověřit, že schéma `private` není vystavené. Klientské role mají úzce omezený databázový přístup k helperům ve schématu `private` kvůli volání `SECURITY INVOKER` wrapperů; přímé REST vystavení interních helperů není zamýšlené.
3. Identita správce Michal Pokorský, kontaktní e-mail a datum revize 14. 12. 2026 jsou doplněny do `privacy.html`. Byla stanovena navržená retenční doba 3 měsíců od poslední aktivity cloudového účtu. Automatický výmaz po této době ale zatím není implementován ani naplánován; před aktivací účtů je nutné jej dokončit a otestovat. Právní text zůstává pracovním návrhem.
4. Ověřit a zdokumentovat DPA, subdodavatele, zálohy, logy a případné mezinárodní přenosy u GitHub Pages, Supabase, Google/Gmail SMTP, Cloudflare a esm.sh.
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
- Při poslední kontrole Supabase linter hlásí jeden warning: vypnutou ochranu proti uniklým/kompromitovaným heslům (`Leaked Password Protection Disabled`); nejde o problém související s přidáním úrovní. Zůstávají také informační nálezy: `RLS Enabled No Policy` u `level_results` (záměrně bez přímého klientského přístupu; operace probíhají přes RPC) a nepoužitý index `game_sessions_user_updated_idx` v dosud prázdné databázi.
- Právní text je návrh, nikoli právní stanovisko.

## Region a dodavatelé
- Hlavní databáze a Auth služba projektu jsou hostované v zvoleném regionu Frankfurt, `eu-central-1`.
- Region je kontrola umístění primárních dat, nikoli automatická záruka souladu s GDPR. Prověř DPA, zálohy, logy, subdodavatele a mezinárodní přenosy.
- Knihovna Supabase JS se nyní načítá z esm.sh až po otevření účtových funkcí. Pokud chceme minimalizovat dalšího příjemce IP adresy, můžeme ji v další iteraci zabalit přímo do statických souborů aplikace.

## Stav ověření
- SMTP Gmail, URL konfigurace a obě OTP šablony byly potvrzeny majitelem jako upravené. Testovací e-mailový OTP kód byl doručen, účet se podařilo ověřit a dokončit hráčský profil.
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
- Supabase linter nehlásí warning ani critical bezpečnostní nález. Zůstávají dva informační nálezy: `level_results` bez přímé RLS politiky (záměrně; operace probíhají přes RPC) a nepoužitý index `game_sessions_user_updated_idx`.

## Stav po testu
`supabase-config.js` má `accountsEnabled: true` pro režim ručně pozvaných testerů. Veřejná registrace zůstává v Supabase Auth vypnutá a klient posílá OTP požadavek s `shouldCreateUser: false`. Hostovské hraní zůstává dostupné. Service Worker používá cache `ceska-osmismerka-v34`.

## Veřejné spuštění
Současný režim je určen pouze pro ručně vytvořené testery. Veřejné registrace ponech vypnuté. Před otevřením aplikace veřejnosti dokonči end-to-end testy, ověř vystavená schémata, retenční lhůty, identifikaci správce a právní kontrolu informace o soukromí.


## Mapa hry – tři oblasti a 24 úrovní
- Herní katalog všech oblastí a úrovní je sdílený v `levels.js`; používají jej herní obrazovka i samostatná stránka `mapa.html`.
- Mapa má tři oblasti a celkem 24 osmisměrek (192 slov). Příroda a Město mají po šesti úrovních; Za městem nově obsahuje dvanáct úrovní:
  - **Příroda – Les na okraji města:** Lesní stezka (`forest-01`, zachovává původní slova i uložený postup), Zvířata (`animals-01`), Rostliny (`plants-01`), Potok (`water-01`), Lesní plody (`berries-01`), Ptáci a hmyz (`birds-01`).
  - **Město – Ulice, náměstí a parky:** Náměstí (`town-01`), Obchody (`town-02`), Doprava (`town-03`), Městský park (`town-04`), Kultura (`town-05`), Škola (`town-06`).
  - **Za městem – Vesnice, pole a kopce:** Pole a louky (`beyond-01`), Vesnice (`beyond-02`), Kopce (`beyond-03`), Sad (`beyond-04`), Nádraží (`beyond-05`), Vyhlídka (`beyond-06`), Zřícenina (`beyond-07`), Rybník (`beyond-08`), Tábořiště (`beyond-09`), Farma (`beyond-10`), Mokřady (`beyond-11`), Lesní chata (`beyond-12`).
- Každá úroveň má vlastní 10×10 mřížku, osm hledaných slov a vlastní lokální i cloudový postup. Generátor nejprve umisťuje delší slova a před vyplněním mřížky zkontroluje dostupná umístění; zkouška 1 800 náhodných mřížek proběhla bez selhání.
- Stránka `mapa.html` obsahuje tužkou kreslený plán všech tří oblastí. Všech 24 bodů se vykresluje z katalogu a dostává jedinečné globální číslo 1–24; dokončené místo si číslo ponechá a stav dokončení se zobrazuje zvlášť. Kliknutí otevře detail místa, počet nalezených a zbývajících slov a hodnocení. Výběr spouští `index.html?level=<id>`.
- Postup hosta i účtu se ukládá odděleně podle ID úrovně v `localStorage`. Při dokončení se ukládají hvězdičky pro mapu. Cloudové relace a výsledky používají samostatná ID úrovní; databázové RPC `save_game_session` a `submit_level_result` povolují všech 24 aktuálních ID a zachovávají několik starších ID pro kompatibilitu.
- Přihlášená mapa (až budou cloudové účty znovu povoleny) načítá vlastní rozehrané relace z `game_sessions` přes existující RLS politiku `sessions_select_own` a pouze vlastní dokončené výsledky přes RPC `get_my_level_results`. Přímý klientský přístup k `level_results` zůstává zakázán.
- Service worker používá cache `ceska-osmismerka-v33`, která zahrnuje `mapa.html` a `levels.js`; navigace s `?level=` používá cachovanou stránku hry i při offline otevření.
