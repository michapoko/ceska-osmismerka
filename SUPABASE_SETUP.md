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
- `supabase/functions/delete-account/index.ts`: návrh serverového endpointu pro smazání účtu; zatím není nasazen.
- `privacy.html`: pracovní návrh informace o zpracování údajů; před zveřejněním musí být doplněn a právně zkontrolován.

## Zbývající kroky před aktivací účtů
1. V Authentication → Providers → Email ověř nastavení e-mail OTP a potvrzování e-mailu.
2. Uprav e-mailovou šablonu tak, aby zpráva obsahovala `{{ .Token }}` (jednorázový číselný kód).
3. Pro skutečné uživatele nastav vlastní SMTP službu. Vestavěný SMTP Supabase je pouze pro testování: zprávy posílá jen na předem povolené adresy členů týmu a má nízký limit. Před výběrem SMTP dodavatele prověř jeho DPA, lokalitu, subdodavatele a retenční lhůty.
4. Nastav Site URL na `https://michapoko.github.io` a povol Redirect URL `https://michapoko.github.io/ceska-osmismerka/`.
5. Nasazení Edge Function `delete-account` a nastavení jejích secrets: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`. Tajný service-role klíč patří pouze do serverových secrets.
6. Před otevřením registrací doplň identitu a kontakt správce, retenční lhůty, posuď DPA/subdodavatele a aktualizuj `privacy.html`.
7. Ve Cloudflare Turnstile vytvoř widget pro hostname `michapoko.github.io`, v režimu Managed a regionu Rest of World. Zkopíruj Sitekey a Secret key.
8. Veřejný Sitekey vlož do položky `turnstileSiteKey` v `supabase-config.js`. Klientská integrace v `index.html` už token získá a předá Supabase do `signInWithOtp`.
9. V Supabase Authentication → Protection → CAPTCHA zapni ochranu, vyber Cloudflare Turnstile a vlož Secret key. Secret key nikdy nevkládej do GitHubu ani do klientské aplikace.
10. Ověř celý proces registrace, přihlášení, synchronizace, odhlášení a výmazu účtu v testovacím provozu.

## Bezpečnostní a provozní poznámky
- Klientská integrace Cloudflare Turnstile je připravená: aplikace načte widget podle veřejného Sitekey a předá token do `signInWithOtp({ options: { captchaToken } })`. Samotná serverová ochrana v Supabase ještě není zapnutá. Zapni ji až po vložení Sitekey do klienta a Secret key do Supabase.
- Turnstile používá hostname `michapoko.github.io` (bez protokolu a cesty). Cloudflare vyžaduje povolený hostname a token se musí serverově ověřit; tokeny vyprší po 5 minutách a jsou jednorázové.
- Věk 15+ je v aplikaci samostatné prohlášení; není to nezávislé ověření věku.
- Veřejný žebříček je samostatný opt-in; výchozí hodnota je false. E-mail se do žebříčku nevrací.
- Herní relace jsou oddělené per zařízení; načtení relace z dalšího zařízení vytvoří novou relaci, aby souběžné hraní nepřepisovalo původní.
- Skóre z klienta je zatím základně validováno, nikoli odolné proti sofistikovanému podvádění. Pro soutěžní veřejnou verzi bude vhodné serverové ověřování puzzle seedů a řešení.
- Účet zatím nepůjde bezpečně smazat z klienta, dokud není Edge Function nasazena. Tlačítko v aplikaci ji volá až po nasazení.
- První bezpečnostní kontrola databáze nenašla kritickou chybu. Supabase upozornil na informační nález `RLS Enabled No Policy` u `level_results`; tabulka je záměrně bez přímé klientské politiky a zápisy/čtení probíhají jen přes omezené RPC funkce. Druhý informační nález je nepoužitý index; v prázdné nové databázi není důvod ho zatím odstraňovat.
- Právní text je návrh, nikoli právní stanovisko.

## Region a dodavatelé
- Hlavní databáze a Auth služba projektu jsou hostované v zvoleném regionu Frankfurt, `eu-central-1`.
- Region je kontrola umístění primárních dat, nikoli automatická záruka souladu s GDPR. Prověř DPA, zálohy, logy, subdodavatele a mezinárodní přenosy.
- Knihovna Supabase JS se nyní načítá z esm.sh až po otevření účtových funkcí. Pokud chceme minimalizovat dalšího příjemce IP adresy, můžeme ji v další iteraci zabalit přímo do statických souborů aplikace.

## Aktivace účtů až po kontrole
`supabase-config.js` má `accountsEnabled: false`. Nezapínej ho, dokud nebudou hotové všechny kroky výše. Do té doby zůstává dostupné hostovské hraní.
