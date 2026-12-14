// Veřejná konfigurace klienta Supabase.
// Publishable key a Turnstile Sitekey jsou určené pro prohlížeč.
// Nikdy sem nevkládej secret/service_role key.
// Účty zůstávají vypnuté, dokud nebude dokončen SMTP, CAPTCHA a právní kontrola.
window.SUPABASE_CONFIG = {
  url: "https://ntibfmvdvimrrkwtazmx.supabase.co",
  anonKey: "sb_publishable_VYlgIFlViib7ZgXrnb_HuHQ_6olQ27rq",
  turnstileSiteKey: "0x4AAAAAAGvt4HN-ZeKyKfeo",
  accountsEnabled: false
};
