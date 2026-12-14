# Setup cloudových účtů – Česká osmisměrka

## Aktuální stav projektu
- Supabase projekt **ceska-osmismerka** už byl vytvořen v organizaci **michapoko**.
- Project ref: `ntibfmvdvimrrkwtazmx`.
- Region: Frankfurt / Central EU, `eu-central-1`.
- Organizace je na plánu Free; cena za vytvoření projektu byla potvrzena jako **0 USD/měsíc**. Případné další účtované služby nebo limity je nutné sledovat v dashboardu.
- Počáteční databázové schéma `supabase/schema.sql` už bylo úspěšně nasazeno.
- RLS je zapnuté pro všechny tři datové tabulky.
- Webová konfigurace obsahuje Project URL a veřejný publishable key, ale `accountsEnabled` zůstává **false**.

## Co už existuje
- `index.html`: úvodní menu, host režim a UI pro OTP účet, přihlášení, žebříček a relace z jiných zařízení.
- `supabase-config.js`: Project URL a publishable key; cloudové účty jsou bezpečně vypnuté.
- `supabase/schema.sql`: tabulky, RLS a omezené RPC funkce. Privilegované helpery jsou v neveřejném schématu `private`; veřejné RPC wrappery používají `SECURITY INVOKER`.
- `supabase/functions/delete-account/index.ts`: serverový endpoint pro smazání účtu; nově používá `@supabase/server`, ověřuje přihlášeného uživatele a vyžaduje čerstvé přihlášení (nejvýše 10 minut). Na produkční projekt se ještě musí nasadit.
- `privacy.html`: pracovní návrh informace o zpracování údajů; před zveřejněním musí být doplněn a právně zkontrolován.

## Zbývající kroky před aktivací účtů
1. V Authentication → Providers → Email ověř nastavení e-mail OTP a potvrzování e-mailu.
2. Uprav e-mailovou šablonu tak, aby zpráva obsahovala `{{ .Token }}` (jednorázový číselný kód).
3. Pro skutečné uživatele nastav vlastní SMTP službu. Vestavěný SMTP Supabase je pouze pro testování: zprávy posílá jen na předem povolené adresy členů týmu a má nízký limit. Před výběrem SMTP dodavatele prověř jeho DPA, lokalitu, subdodavatele a retenční lhůty.
4. Nastav Site URL na `https://michapoko.github.io` a povol Redirect URL `https://michapoko.github.io/ceska-osmismerka/`.
5. Nasadit Edge Function `delete-account` s výchozím `verify_jwt = true`; brána Supabase i `withSupabase({ auth: 'user' })` ověří přihlašovací JWT. Funkce používá serverový `ctx.supabaseAdmin` a automaticky dostupný `SUPABASE_SECRET_KEYS`; tajný klíč nesmí být v GitHubu ani v klientu. Před nasazením je v repozitáři nastavena odpovídající konfigurace `supabase/config.toml`.
6. Před otevřením registrací doplň identitu a kontakt správce, retenční lhůty, posuď DPA/subdodavatele a aktualizuj `privacy.html`.
7. Cloudflare Turnstile widget pro hostname `michapoko.github.io` byl vytvořen v režimu Managed.
8. Veřejný Sitekey je uložen v `supabase-config.js`; klientská integrace v `index.html` načítá widget a předává token do `signInWithOtp`. Funkčnost vykreslení a získání tokenu byla vizuálně ověřena na iPadu.
9. Majitel potvrdil zapnutí CAPTCHA ochrany v Supabase → Authentication → Attack Protection s poskytovatelem Cloudflare Turnstile a vložení Secret key. Hodnotu tajného klíče nelze zpětně číst ani nezávisle ověřit.
10. Ověř celý proces registrace, přihlášení, synchronizace, odhlášení a výmazu účtu v testovacím provozu.

## Bezpečnostní a provozní poznámky
- Klientská integrace Cloudflare Turnstile je připravená: aplikace načte widget podle veřejného Sitekey a předá token do `signInWithOtp({ options: { captchaToken } })`. Samotná serverová ochrana v Supabase ještě není zapnutá. Zapni ji až po vložení Sitekey do klienta a Secret key do Supabase.
- Turnstile používá hostname `michapoko.github.io` (bez protokolu a cesty). Cloudflare vyžaduje povolený hostname a token se musí serverově ověřit; tokeny vyprší po 5 minutách a jsou jednorázové.
- Věk 15+ je v aplikaci samostatné prohlášení; není to nezávislé ověření věku.
- Veřejný žebříček je samostatný opt-in; výchozí hodnota je false. E-mail se do žebříčku nevrací.
- Herní relace jsou oddělené per zařízení; načtení relace z dalšího zařízení vytvoří novou relaci, aby souběžné hraní nepřepisovalo původní.
- Skóre z klienta je zatím základně validováno, nikoli odolné proti sofistikovanému podvádění. Pro soutěžní veřejnou verzi bude vhodné serverové ověřování puzzle seedů a řešení.
- Tlačítko pro smazání účtu volá `delete-account`. Funkce před nevratným výmazem požaduje autentizaci mladší než 10 minut, odvolá obnovovací relace a poté odstraní uživatele; FK k profilu, relacím a výsledkům mají `ON DELETE CASCADE`. Již vydané access tokeny mohou zůstat platné do expirace. Po nasazení je nutné otestovat celý tok na testovacím účtu.
- První bezpečnostní kontrola databáze nenašla kritickou chybu. Supabase upozornil na informační nález `RLS Enabled No Policy` u `level_results`; tabulka je záměrně bez přímé klientské politiky a zápisy/čtení probíhají jen přes omezené RPC funkce. Druhý informační nález je nepoužitý index; v prázdné nové databázi není důvod ho zatím odstraňovat.
- Právní text je návrh, nikoli právní stanovisko.

## Region a dodavatelé
- Hlavní databáze a Auth služba projektu jsou hostované v zvoleném regionu Frankfurt, `eu-central-1`.
- Region je kontrola umístění primárních dat, nikoli automatická záruka souladu s GDPR. Prověř DPA, zálohy, logy, subdodavatele a mezinárodní přenosy.
- Knihovna Supabase JS se nyní načítá z esm.sh až po otevření účtových funkcí. Pokud chceme minimalizovat dalšího příjemce IP adresy, můžeme ji v další iteraci zabalit přímo do statických souborů aplikace.

## Stav ověření
- SMTP Gmail, e-mailová OTP šablona a URL konfigurace byly nastaveny majitelem; jejich konkrétní hodnoty nejsou z administrace zpřístupněny, proto nejsou nezávisle ověřené.
- Cloudflare Turnstile se úspěšně vykreslil v UI a vrátil token. Zpětné ověření tajného klíče na straně Supabase zatím nelze bez testovacího OTP požadavku potvrdit.
- Databázové FK `profiles`, `game_sessions` a `level_results` odkazují na `auth.users` s `ON DELETE CASCADE`.
- V projektu zatím nebyla nasazena žádná Edge Function.

## Aktivace účtů až po kontrole
`supabase-config.js` má `accountsEnabled: false`. Nezapínej ho, dokud nebudou hotové všechny kroky výše. Do té doby zůstává dostupné hostovské hraní.
