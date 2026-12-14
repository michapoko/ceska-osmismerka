// Veřejná konfigurace klienta Supabase.
// Vlož pouze Project URL a anon/publishable key.
// NIKDY sem nevkládej service_role key ani jiný tajný klíč.
// Účty zůstávají vypnuté, dokud nedokončíme SMTP, CAPTCHA a právní informace.
window.SUPABASE_CONFIG = {
  url: "",
  anonKey: "",
  accountsEnabled: false
};
