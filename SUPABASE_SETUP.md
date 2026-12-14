# Setup cloudových účtů – Česká osmisměrka

## Aktuální stav projektu
- Supabase projekt **ceska-osmismerka** už byl vytvořen v organizaci **michapoko**.
- Project ref: `ntibfmvdvimrrkwtazmx`.
- Region: Frankfurt / Central EU, `eu-central-1`.
- Organizace je na plánu Free; cena za vytvoření projektu byla potvrzena jako **0 USD/měsíc**. Případné další účtované služby nebo limity je nutné sledovat v dashboardu.
- Databázové schéma a následné migrace jsou nasazeny: `initial_game_schema`, `restrict_private_schema_access`, `grant_minimal_private_rpc_access`, `tighten_rpc_execute_privileges`, `restore_invoker_rpc_wrappers`.
- RLS je zapnuté pro všechny tři datové tabulky.
- Webová konfigurace obsahuje Project URL a veřejný publishable key, ale `accountsEnabled` zůstává **false**.

## Co už existuje
- `index.html`: úvodní menu, host režim a UI pro OTP účet, přihlášení, žebříček a relace z jiných zařízení.
- `supabase-config.js`: Project URL a publishable key; cloudové účty jsou bezpečně vypnuté.
- `supabase/schema.sql`: aktuální zdrojový snapshot tabulek, RLS, privátních helperů a veřejných RPC wrapperů. Wrappery používají `SECURITY INVOKER`; klientské role mají úzce omezený přístup k helperům ve schématu `private`. Schéma `private` musí zůstat mimo Data API → Exposed schemas.
- `supabase/functions/delete-account/index.ts`: serverový endpoint pro smazání účtu. Je nasazen v Supabase jako `delete-account`, stav `ACTIVE`, verze 1, `verify_jwt = true`. Používá `@supabase/server`, ověřuje vlastníka účtu a vyžaduje přihlášení mladší než 10 minut.
- `privacy.html`: pracovní návrh informace o zpracování údajů; před zveřejněním musí být doplněn a právně zkontrolován.

## Zbývající kroky před aktivací účtů
1. V Authentication → Providers → Email ověř nastavení OTP a potvrzení e-mailu; vlastník projektu hlásí, že OTP šablona s `{{ .Token }}` a URL konfigurace už jsou nastavené. Chybí end-to-end test doručení a ověření kódu.
2. Vlastník projektu nastavil vlastní Gmail SMTP. Před ostrým provozem ještě ověřit doručitelnost, limity, podmínky účtu a vhodnost Gmailu pro očekávaný objem zpráv.
3. Edge Function `delete-account` už je nasazená. Otevři [Edge Functions](https://supabase.com/dashboard/project/ntibfmvdvimrrkwtazmx/functions) pro kontrolu jejího stavu. Funkce má `Verify JWT` zapnuté a používá `@supabase/server` s `auth: 'user'` a serverový `ctx.supabaseAdmin`; žádný tajný klíč se nekopíruje do GitHubu.
4. V Supabase Data API → Exposed schemas ověř, že `private` není mezi vystavenými schématy. Zůstaň u standardních veřejných schémat; interní helpery nesmí být dostupné jako samostatné REST RPC endpointy.
5. Před otevřením registrací doplň identitu a adresu správce, konkrétní retenční lhůty a datum aktualizace, ověř DPA/subdodavatele a dokonči právní kontrolu `privacy.html`.
7. Cloudflare Turnstile widget pro hostname `michapoko.github.io` byl vytvořen v režimu Managed.
8. Veřejný Sitekey je uložen v `supabase-config.js`; klientská integrace v `index.html` načítá widget a předává token do `signInWithOtp`. Funkčnost vykreslení a získání tokenu byla vizuálně ověřena na iPadu.
9. Majitel potvrdil zapnutí CAPTCHA ochrany v Supabase → Authentication → Attack Protection s poskytovatelem Cloudflare Turnstile a vložení Secret key. Hodnotu tajného klíče nelze zpětně číst ani nezávisle ověřit.
10. Ověř celý proces registrace, přihlášení, synchronizace, odhlášení a výmazu účtu v testovacím provozu.

## Bezpečnostní a provozní poznámky
- Klientská integrace Cloudflare Turnstile je připravená: aplikace načte widget podle veřejného Sitekey a předá token do `signInWithOtp({ options: { captchaToken } })`. Majitel potvrdil zapnutí serverové CAPTCHA ochrany v Supabase a vložení Turnstile Secret key; samotnou tajnou hodnotu nelze nezávisle přečíst.
- Turnstile používá hostname `michapoko.github.io` (bez protokolu a cesty). Token má platnost 5 minut a lze ho použít jen jednou; Supabase Auth jej ověřuje proti secretu poskytovatele.
- Věk 15+ je v aplikaci samostatné prohlášení; není to nezávislé ověření věku.
- Veřejný žebříček je samostatný opt-in; výchozí hodnota je false. E-mail se do žebříčku nevrací.
- Herní relace jsou oddělené per zařízení; načtení relace z dalšího zařízení vytvoří novou relaci, aby souběžné hraní nepřepisovalo původní.
- Skóre z klienta je zatím základně validováno, nikoli odolné proti sofistikovanému podvádění. Pro soutěžní veřejnou verzi bude vhodné serverové ověřování puzzle seedů a řešení.
- Tlačítko pro smazání účtu volá `delete-account`. Funkce před nevratným výmazem požaduje autentizaci mladší než 10 minut, odvolá obnovovací relace a poté odstraní uživatele; FK k profilu, relacím a výsledkům mají `ON DELETE CASCADE`. Již vydané access tokeny mohou zůstat platné do expirace. Po nasazení je nutné otestovat celý tok na testovacím účtu.
- Aktuální Supabase linter nehlásí warning ani critical bezpečnostní problém. Zůstávají dva informační nálezy: `RLS Enabled No Policy` u `level_results` (záměrně bez přímého klientského přístupu; operace probíhají přes RPC) a nepoužitý index `game_sessions_user_updated_idx` v dosud prázdné databázi.
- Právní text je návrh, nikoli právní stanovisko.

## Region a dodavatelé
- Hlavní databáze a Auth služba projektu jsou hostované v zvoleném regionu Frankfurt, `eu-central-1`.
- Region je kontrola umístění primárních dat, nikoli automatická záruka souladu s GDPR. Prověř DPA, zálohy, logy, subdodavatele a mezinárodní přenosy.
- Knihovna Supabase JS se nyní načítá z esm.sh až po otevření účtových funkcí. Pokud chceme minimalizovat dalšího příjemce IP adresy, můžeme ji v další iteraci zabalit přímo do statických souborů aplikace.

## Stav ověření
- SMTP Gmail, e-mailová OTP šablona a URL konfigurace byly nastaveny majitelem; jejich konkrétní hodnoty nejsou z administrace zpřístupněny, proto nejsou nezávisle ověřené.
- Cloudflare Turnstile se úspěšně vykreslil v UI a vrátil token. Zpětné ověření tajného klíče na straně Supabase zatím nelze bez testovacího OTP požadavku potvrdit.
- Databázové FK `profiles`, `game_sessions` a `level_results` odkazují na `auth.users` s `ON DELETE CASCADE`.
- V projektu je nasazena funkce `delete-account` (ACTIVE, verze 1, JWT verification zapnuto). Její logika zatím nebyla ověřena kompletním testovacím výmazem, protože registrace zůstávají vypnuté.

## Aktuální technický stav databáze
- Poslední audit ověřil: anonymní role nemůže spustit registrační RPC; role `authenticated` může volat registrační, profilové a herní RPC; veřejná role může volat pouze veřejný žebříček.
- Klientské role nemají `USAGE` ani `EXECUTE` na interních helper funkcích v soukromém schématu? **Pozor: pro volání SECURITY INVOKER wrapperů mají nyní `USAGE` na schématu `private` a jednotlivé funkce mají cílené `EXECUTE` granty. Proto musí `private` zůstat mimo Data API Exposed schemas.**
- Test `public.get_public_leaderboard()` proběhl a v prázdné databázi vrátil prázdný seznam.
- Supabase linter: žádný warning/critical bezpečnostní nález; pouze výše popsané informační položky.

## Aktivace účtů až po kontrole
`supabase-config.js` má `accountsEnabled: false`. Nezapínej ho, dokud nebudou hotové všechny kroky výše. Do té doby zůstává dostupné hostovské hraní.
