// Veřejná konfigurace klienta Supabase.
// Publishable key a Turnstile Sitekey jsou určené pro prohlížeč.
// Nikdy sem nevkládej secret/service_role key.
// Dočasně povoleno pro kontrolovaný test OTP; po testu znovu vypnout.
window.SUPABASE_CONFIG = {
  url: "https://ntibfmvdvimrrkwtazmx.supabase.co",
  anonKey: "sb_publishable_VYLIgFViib7ZgXrnb_HuHQ_6olQ27rq",
  turnstileSiteKey: "0x4AAAAAAGvt4HN-ZeKyKfeo",
  accountsEnabled: true
};
