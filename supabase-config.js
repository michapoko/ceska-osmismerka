// Veřejná konfigurace klienta Supabase.
// Publishable key a Turnstile Sitekey jsou určené pro prohlížeč.
// Nikdy sem nevkládej secret/service_role key.
// Přihlašování existujících, správcem ručně vytvořených testerů je povolené.
// Veřejné registrace jsou zakázané v Supabase Auth (Allow new users to sign up = OFF).
window.SUPABASE_CONFIG = {
  url: "https://ntibfmvdvimrrkwtazmx.supabase.co",
  anonKey: "sb_publishable_VYLIgFViib7ZgXrnb_HuHQ_6olQ27rq",
  turnstileSiteKey: "0x4AAAAAAGvt4HN-ZeKyKfeo",
  accountsEnabled: true
};
