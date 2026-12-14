// Veřejná konfigurace klienta Supabase.
// Publishable key je určený pro prohlížeč. Nikdy sem nevkládej secret/service_role key.
// Účty zůstávají vypnuté, dokud nebude dokončen SMTP, CAPTCHA a právní kontrola.
window.SUPABASE_CONFIG = {
  url: "https://ntibfmvdvimrrkwtazmx.supabase.co",
  anonKey: "sb_publishable_VYLIgFViib7ZgXrnb_HuHQ_6olQ27rq",
  turnstileSiteKey: "", // doplní se po vytvoření widgetu v Cloudflare
  accountsEnabled: false
};
