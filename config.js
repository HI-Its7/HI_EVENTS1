// ✏️ HI EVENTS · Configuração. É o único sítio onde precisas de mexer para personalizar.
window.HI = {
  SUPABASE_URL: "https://tdtzhwetjqxwonsotyki.supabase.co",        // Supabase > Project Settings > API
  SUPABASE_KEY: "sb_publishable_xNKbTaySz1ekrBXTQbGUrg_RR1NLetz",    // Settings > API Keys > "Publishable key" (sb_publishable_...). NUNCA a secret key
  SITE_URL: "https://hi-its7.github.io/HI_EVENTS1", // onde o site está publicado
  EVENT: {                                         // dados do evento (usados ao criar o evento)
    name: "HI CHRISTMAS GATHERING",
    date_text: "25 Dezembro 2026 · 14H00",
    place: "AYLAN HOTEL",
    description: "Será um prazer contar com a tua presença."
  },
  // Mensagem do WhatsApp. Podes usar {nome}, {evento} e {link}
  WHATSAPP_MSG: "Olá {nome}! Foste convidado(a) para {evento}. Abre o teu convite e confirma a presença: {link}"
};
