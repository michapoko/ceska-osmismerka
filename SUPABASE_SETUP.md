# Setup cloudových účtů – Česká osmisměrka

## Soubory
- index.html: úvodní menu, host režim a UI pro OTP účet, přihlášení, žebříček a relace z jiných zařízení.
- supabase-config.js: veřejná klientská konfigurace – zatím prázdná.
- supabase/schema.sql: databázové tabulky, RLS a RPC funkce.
- supabase/functions/delete-account/index.ts: bezpečný serverový endpoint pro smazání účtu.
- privacy.html: pracovní návrh informace o zpracování údajů; před zveřejněním musí být doplněn.

## Aktivace Supabase
1. Vytvoř projekt v konkrétním regionu Central EU (Frankfurt), kód eu-central-1. Nevybírej jen obecnou oblast Europe. Region projektu po vytvoření nelze jednoduše přepnout; změna vyžaduje migraci do nového projektu.
2. V Supabase SQL Editor spusť celý soubor supabase/schema.sql.
3. V Project Settings → API zkopíruj Project URL a anon/publishable key do supabase-config.js.
   - Tyto klientské hodnoty jsou určeny pro prohlížeč.
   - Nikdy nevkládej service_role key do repozitáře ani do front-endu.
4. V Authentication → Providers → Email zapni Email OTP a ponech zapnuté potvrzení e-mailu.
5. Uprav e-mailovou šablonu tak, aby zpráva obsahovala {{ .Token }} (jednorázový číselný kód).
6. Pro skutečné uživatele nastav vlastní SMTP službu. Vestavěný SMTP Supabase je pouze pro testování: zprávy posílá jen na předem povolené adresy členů týmu a má nízký limit. Před výběrem SMTP dodavatele prověř jeho DPA, lokalitu, subdodavatele a retenční lhůty.
7. Nastav Site URL na https://michapoko.github.io a povol Redirect URL https://michapoko.github.io/ceska-osmismerka/.
8. Deploy Edge Function delete-account z adresáře supabase/functions/delete-account a nastav její secrets: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY.
9. Před otevřením registrací doplň identitu a kontakt správce, retenční lhůty, posuď DPA/subdodavatele a aktualizuj privacy.html.

## Důležité poznámky
- Věk 15+ je v aplikaci samostatné prohlášení; není to nezávislé ověření věku.
- Veřejný provoz OTP registrací vyžaduje vlastní SMTP. Výchozí Supabase SMTP slouží jen pro testování a má restrikce adres i limit odesílání.
- Před veřejným provozem zapni ochranu proti botům (např. Supabase CAPTCHA s Cloudflare Turnstile nebo hCaptcha) a uprav klientský kód tak, aby odesílal ověřovací token.
- Veřejný žebříček je samostatný opt-in; výchozí hodnota je false.
- E-mail se nevrací do veřejného žebříčku.
- get_public_leaderboard vrací jen přezdívku, body a počet úrovní.
- Herní relace jsou oddělené per zařízení; načtení relace z dalšího zařízení vytvoří novou relaci, aby souběžné hraní nepřepisovalo původní.
- Skóre z klienta je zatím základně validováno, nikoli odolné proti sofistikovanému podvádění. Pro soutěžní veřejnou verzi bude vhodné serverové ověřování puzzle seedů a řešení.
- Účet zatím nepůjde bezpečně smazat z klienta, dokud není Edge Function nasazena. Tlačítko v aplikaci ji volá až po nasazení.
- Právní text je návrh, nikoli právní stanovisko.

## Region a dodavatelé
- Hlavní databáze a Auth služba projektu jsou hostované v zvoleném regionu. Region Frankfurt je eu-central-1.
- Region je kontrola umístění primárních dat, nikoli automatická záruka souladu s GDPR. Prověř DPA, zálohy, logy, subdodavatele a mezinárodní přenosy.
- Edge Function pro smazání účtu se volá s regionem eu-central-1; funkce je nasazená globálně, ale volání je směrováno do Frankfurtu.
- Knihovna Supabase JS se nyní načítá z esm.sh až po otevření účtových funkcí. Pokud chceme minimalizovat dalšího příjemce IP adresy, můžeme ji v další iteraci zabalit přímo do statických souborů aplikace.

## Aktivace účtů až po kontrole
Soubor supabase-config.js má přepínač accountsEnabled nastavený na false. Nezapínej ho, dokud nebude:
- vytvořen a zabezpečen Supabase projekt v regionu eu-central-1;
- spuštěno SQL schema a ověřeno RLS;
- nastaven vlastní SMTP dodavatel a ověřena e-mailová šablona OTP;
- doplněna a právně zkontrolována privacy.html s identitou správce a retenčními lhůtami;
- doplněna CAPTCHA ochrana do front-endu a ověřena s Auth;
- nasazena a otestována Edge Function delete-account.
Po dokončení kontroly lze nastavit accountsEnabled na true. Do té doby zůstává bezpečně dostupné hostovské hraní.
