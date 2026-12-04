// HI EVENTS · funções comuns (ligação ao Supabase e login)
const db = supabase.createClient(HI.SUPABASE_URL, HI.SUPABASE_KEY);
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// Mostra o login se não houver sessão; chama start() quando a pessoa entra.
async function gate(start) {
  const show = s => { $('#login').hidden = !!s; $('#app').hidden = !s; if (s) start(s.user); };
  show((await db.auth.getSession()).data.session);
  $('#login').onsubmit = async e => {
    e.preventDefault();
    const { error } = await db.auth.signInWithPassword({ email: $('#email').value, password: $('#pass').value });
    if (error) return ($('#err').textContent = 'Email ou palavra-passe errados.');
    show((await db.auth.getSession()).data.session);
  };
  $('#logout').onclick = async () => { await db.auth.signOut(); location.reload(); };
}
