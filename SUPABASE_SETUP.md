# Setup cloudových účtů – Česká osmisměrka

## Aktuální stav projektu
- Supabase projekt **ceska-osmismerka** už byl vytvořen v organizaci **michapoko**.
- Project ref: `ntibfmvdvimrrkwtazmx`.
- Region: Frankfurt / Central EU, `eu-central-1`.
- Organizace je na plánu Free; cena za vytvoření projektu byla potvrzena jako **0 USD/měsíc**. Případné další účtované služby nebo limity je nutné sledovat v dashboardu.
- Databázové schéma a následné migrace jsou nasazeny: `initial_game_schema`, `restrict_private_schema_access`, `grant_minimal_private_rpc_access`, `tighten_rpc_execute_privileges`, `restore_invoker_rpc_wrappers`.
- RLS je zapnuté pro všechny tři datové tabulky.
- Webová konfigurace obsahuje Project URL, veřejný publishable key a Turnstile Sitekey. `accountsEnabled` je nyní **dočasně true pouze pro kontrolovaný test OTP**; po testu se má vrátit na `false`.

## Co už existuje
- `index.html`: úvodní menu, host režim a UI pro OTP účet, přihlášení, žebříček a relace z jiných zařízení.
- `supabase-config.js`: Project URL a publishable key; cloudové účty jsou bezpečně vypnuté.
- `supabase/schema.sql`: aktuální zdrojový snapshot tabulek, RLS, privátních helperů a veřejných RPC wrapperů. Wrappery používají `SECURITY INVOKER`; klientské role mají úzce omezený přístup k helperům ve schématu `private`. Schéma `private` musí zůstat mimo Data API → Exposed schemas.
- `supabase/functions/delete-account/index.ts`: serverový endpoint pro smazání účtu. Je nasazen v Supabase jako `delete-account`, stav `ACTIVE`, verze 1, `verify_jwt = true`. Používá `@supabase/server`, ověřuje vlastníka účtu a vyžaduje přihlášení mladší než 10 minut.
- `privacy.html`: pracovní návrh informace o zpracování údajů; před zveřejněním musí být doplněn a právně zkontrolován.

## Zbývající kroky před aktivací účtů
1. Ověřit e-mailové OTP end-to-end. Pro nové/nepotvrzené adresy Supabase používá šablonu **Confirm signup**, pro již potvrzené adresy **Magic link**. V obou šablonách musí být použito `{{ .Token }}` a nesmí v nich zůstat odkaz `{{ .ConfirmationURL }}`. Aplikace výslovně předává `emailRedirectTo = https://michapoko.github.io/ceska-osmismerka/`. Supabase účet `michapoko@gmail.com` je už potvrzený, ale při prvním pokusu se nestihl vytvořit hráčský profil; nová verze umí profil dokončit po přihlášení.
2. V Supabase **Data API → Exposed schemas** ověřit, že schéma `private` není vystavené. Klientské role mají úzce omezený databázový přístup k helperům ve schématu `private` kvůli volání `SECURITY INVOKER` wrapperů; přímé REST vystavení interních helperů není zamýšlené.
3. Provést testovací registraci, přihlášení, synchronizaci a výmaz pouze na testovacím účtu. Před testem bude nutné dočasně povolit cloudové účty; nyní jsou vypnuté.
4. Před otevřením registrací doplnit skutečnou identitu a adresu správce, konkrétní retenční lhůty a datum aktualizace, ověřit DPA/subdodavatele a nechat právně zkontrolovat `privacy.html`.
5. Teprve po výše uvedeném zapnout `accountsEnabled: true` a provést finální kontrolu na iPadu i v běžném desktopovém prohlížeči.
6. Zvážit lokální zabalení knihovny Supabase JS místo načítání z externího CDN `esm.sh`, aby se při otevření účtových funkcí omezilo předání technických údajů dalšímu poskytovateli.

## Bezpečnostní a provozní poznámky
- Klientská integrace Cloudflare Turnstile je připravená: aplikace načte widget podle veřejného Sitekey a předá token do `signInWithOtp({ options: { captchaToken } })`. Majitel potvrdil zapnutí serverové CAPTCHA ochrany v Supabase a vložení Turnstile Secret key; samotnou tajnou hodnotu nelze nezávisle přečíst.
- Turnstile používá hostname `michapoko.github.io` (bez protokolu a cesty). Token má platnost 5 minut a lze ho použít jen jednou; Supabase Auth jej ověřuje proti secretu poskytovatele.
- Věk 15+ je v aplikaci samostatné prohlášení; není to nezávislé ověření věku.
- Veřejný žebříček je samostatný opt-in; výchozí hodnota je false. E-mail se do žebříčku nevrací.
- Herní relace jsou oddělené per zařízení; načtení relace z dalšího zařízení vytvoří novou relaci, aby souběžné hraní nepřepisovalo původní.
- Skóre z klienta je zatím základně validováno, nikoli odolné proti sofistikovanému podvádění. Pro soutěžní veřejnou verzi bude vhodné serverové ověřování puzzle seedů a řešení.
- Tlačítko pro smazání účtu volá nasazenou funkci `delete-account`. Funkce ověřuje konkrétní JWT session proti `auth.sessions` a požaduje její vznik v posledních 10 minutách; potom odvolá obnovovací relace a odstraní uživatele. FK k profilu, relacím a výsledkům mají `ON DELETE CASCADE`. Již vydané access tokeny mohou zůstat platné do expirace. Kompletní úspěšný výmaz zatím nebyl testován.
- Aktuální Supabase linter nehlásí warning ani critical bezpečnostní problém. Zůstávají dva informační nálezy: `RLS Enabled No Policy` u `level_results` (záměrně bez přímého klientského přístupu; operace probíhají přes RPC) a nepoužitý index `game_sessions_user_updated_idx` v dosud prázdné databázi.
- Právní text je návrh, nikoli právní stanovisko.

## Region a dodavatelé
- Hlavní databáze a Auth služba projektu jsou hostované v zvoleném regionu Frankfurt, `eu-central-1`.
- Region je kontrola umístění primárních dat, nikoli automatická záruka souladu s GDPR. Prověř DPA, zálohy, logy, subdodavatele a mezinárodní přenosy.
- Knihovna Supabase JS se nyní načítá z esm.sh až po otevření účtových funkcí. Pokud chceme minimalizovat dalšího příjemce IP adresy, můžeme ji v další iteraci zabalit přímo do statických souborů aplikace.

## Stav ověření
- SMTP Gmail, URL konfigurace a obě OTP šablony byly potvrzeny majitelem jako upravené. První test založil a potvrdil Auth účet, ale profil se nevytvořil; nová aplikace nabízí dokončení profilu po přihlášení.
- Cloudflare Turnstile se úspěšně vykreslil v UI a vrátil token. První registrační e-mail obsahoval potvrzovací odkaz a návrat skončil na kořenové adrese GitHub Pages s `otp_expired`. V aplikaci je nyní explicitní `emailRedirectTo`; majitel potvrdil úpravu šablon Confirm signup a Magic link na `{{ .Token }}`.
- Databázové FK `profiles`, `game_sessions` a `level_results` odkazují na `auth.users` s `ON DELETE CASCADE`.
- V projektu je nasazena funkce `delete-account` (ACTIVE, verze 1, JWT verification zapnuto). Její logika zatím nebyla ověřena kompletním testovacím výmazem, protože registrace zůstávají vypnuté.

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

## Dočasný režim testování
`supabase-config.js` má nyní `accountsEnabled: true` pouze pro kontrolovaný test OTP na známé adrese. Aplikace explicitně předává návratovou URL `https://michapoko.github.io/ceska-osmismerka/`. Aplikace je veřejně dostupná, takže během krátkého testovacího okna může registraci zkusit kdokoli. Ihned po testu vrať `accountsEnabled: false`. Toto dočasné povolení není souhlasem s ostrým veřejným spuštěním.

## Ostré spuštění
Cloudové účty ponech vypnuté, dokud nebudou dokončeny end-to-end testy, ověření vystavených schémat, doplnění identifikace správce, retenčních lhůt a právní kontrola informace o soukromí.
