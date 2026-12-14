# Setup cloudových účtů – Česká osmisměrka

## Soubory
- index.html: úvodní menu, host režim a UI pro OTP účet, přihlášení, žebříček a relace z jiných zařízení.
- supabase-config.js: veřejná klientská konfigurace – zatím prázdná.
- supabase/schema.sql: databázové tabulky, RLS a RPC funkce.
- supabase/functions/delete-account/index.ts: bezpečný serverový endpoint pro smazání účtu.
- privacy.html: pracovní návrh informace o zpracování údajů; před zveřejněním musí být doplněn.

## Aktivace Supabase
1. Vytvoř projekt v regionu EU Central (Frankfurt), pokud je tento region při založení projektu dostupný.
2. V Supabase SQL Editor spusť celý soubor supabase/schema.sql.
3. V Project Settings → API zkopíruj Project URL a anon/publishable key do supabase-config.js.
   - Tyto klientské hodnoty jsou určeny pro prohlížeč.
   - Nikdy nevkládej service_role key do repozitáře ani do front-endu.
4. V Authentication → Providers → Email zapni Email OTP.
5. Uprav e-mailovou šablonu tak, aby zpráva obsahovala {{ .Token }} (jednorázový číselný kód).
6. Nastav Site URL na https://michapoko.github.io a povol Redirect URL https://michapoko.github.io/ceska-osmismerka/.
7. Deploy Edge Function delete-account z adresáře supabase/functions/delete-account a nastav její secrets: SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY.
8. Před otevřením registrací doplň identitu a kontakt správce, retenční lhůty, posuď DPA/subdodavatele a aktualizuj privacy.html.

## Důležité poznámky
- Věk 15+ je v aplikaci samostatné prohlášení; není to nezávislé ověření věku.
- Veřejný žebříček je samostatný opt-in; výchozí hodnota je false.
- E-mail se nevrací do veřejného žebříčku.
- get_public_leaderboard vrací jen přezdívku, body a počet úrovní.
- Herní relace jsou oddělené per zařízení; načtení relace z dalšího zařízení vytvoří novou relaci, aby souběžné hraní nepřepisovalo původní.
- Skóre z klienta je zatím základně validováno, nikoli odolné proti sofistikovanému podvádění. Pro soutěžní veřejnou verzi bude vhodné serverové ověřování puzzle seedů a řešení.
- Účet zatím nepůjde bezpečně smazat z klienta, dokud není Edge Function nasazena. Tlačítko v aplikaci ji volá až po nasazení.
- Právní text je návrh, nikoli právní stanovisko.
