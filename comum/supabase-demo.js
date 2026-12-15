/* =====================================================================
   Banco de dados de DEMONSTRAÇÃO (substitui o Supabase nas vitrines)
   - Não se conecta a nenhum servidor: tudo fica no aparelho (localStorage).
   - Entra sozinho com um usuário de exemplo (sem tela de login).
   - Mesma interface usada pelos sistemas: auth.* e from(tabela).select/upsert/...
   ===================================================================== */
(function () {
  const PREF = 'demo_db_';
  const USER = { id: 'demo-user', email: 'demo@wcsolutions.com', user_metadata: { nome: 'Usuário Demonstração' } };
  const SESSION = { access_token: 'demo', token_type: 'bearer', user: USER, expires_at: 4102444800 };
  const SEED = (window.DEMO_SEED || {});

  const ler = t => { try { const v = localStorage.getItem(PREF + t); if (v) return JSON.parse(v); } catch (e) {} return JSON.parse(JSON.stringify(SEED[t] || [])); };
  const gravar = (t, rows) => { try { localStorage.setItem(PREF + t, JSON.stringify(rows)); } catch (e) {} };
  const resp = (data, error = null) => Promise.resolve({ data, error, status: error ? 400 : 200, count: Array.isArray(data) ? data.length : null });

  function Query(tabela) {
    this.t = tabela; this.op = 'select'; this.filtros = []; this.ordens = []; this.lim = null; this.modo = null; this.carga = null; this.conf = null; this.retorna = false;
  }
  const P = Query.prototype;
  P.select = function () { if (this.op === 'select') this.op = 'select'; else this.retorna = true; return this; };
  P.insert = function (rows) { this.op = 'insert'; this.carga = [].concat(rows); return this; };
  P.upsert = function (rows, o = {}) { this.op = 'upsert'; this.carga = [].concat(rows); this.conf = (o.onConflict || 'id').split(','); return this; };
  P.update = function (v) { this.op = 'update'; this.carga = v; return this; };
  P.delete = function () { this.op = 'delete'; return this; };
  ['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'in', 'is', 'like', 'ilike'].forEach(k => { P[k] = function (c, v) { this.filtros.push([k, c, v]); return this; }; });
  P.match = function (o) { Object.entries(o).forEach(([c, v]) => this.filtros.push(['eq', c, v])); return this; };
  P.filter = function (c, k, v) { this.filtros.push([k, c, v]); return this; };
  P.order = function (c, o = {}) { this.ordens.push([c, o.ascending !== false]); return this; };
  P.limit = function (n) { this.lim = n; return this; };
  P.range = function (a, b) { this.ini = a; this.lim = b - a + 1; return this; };
  P.single = function () { this.modo = 'single'; return this; };
  P.maybeSingle = function () { this.modo = 'maybe'; return this; };
  P.passa = function (r) {
    return this.filtros.every(([k, c, v]) => {
      const x = r[c];
      switch (k) {
        case 'eq': return x == v; case 'neq': return x != v; case 'gt': return x > v; case 'gte': return x >= v;
        case 'lt': return x < v; case 'lte': return x <= v; case 'in': return (v || []).includes(x); case 'is': return x === v;
        case 'like': case 'ilike': return String(x || '').toLowerCase().includes(String(v || '').replace(/%/g, '').toLowerCase());
      }
      return true;
    });
  };
  P.executar = function () {
    let rows = ler(this.t), out;
    const agora = new Date().toISOString();
    if (this.op === 'select') {
      out = rows.filter(r => this.passa(r));
      for (let i = this.ordens.length - 1; i >= 0; i--) { const [c, asc] = this.ordens[i]; out.sort((a, b) => (a[c] > b[c] ? 1 : a[c] < b[c] ? -1 : 0) * (asc ? 1 : -1)); }
      if (this.ini) out = out.slice(this.ini);
      if (this.lim != null) out = out.slice(0, this.lim);
    } else if (this.op === 'insert' || this.op === 'upsert') {
      out = [];
      this.carga.forEach(nova => {
        const n = Object.assign({}, nova);
        if (n.id == null && this.op === 'insert') n.id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        ['atualizado_em', 'updated_at'].forEach(k => { if (!(k in n)) n[k] = agora; });
        const i = this.op === 'upsert' ? rows.findIndex(r => this.conf.every(c => r[c] == n[c])) : -1;
        if (i >= 0) rows[i] = Object.assign({}, rows[i], n); else rows.push(n);
        out.push(i >= 0 ? rows[i] : n);
      });
      gravar(this.t, rows);
    } else if (this.op === 'update') {
      out = []; rows = rows.map(r => { if (this.passa(r)) { const n = Object.assign({}, r, this.carga); out.push(n); return n; } return r; }); gravar(this.t, rows);
    } else if (this.op === 'delete') {
      out = rows.filter(r => this.passa(r)); gravar(this.t, rows.filter(r => !this.passa(r)));
    }
    if (this.modo === 'single') return resp(out[0] || null, out[0] ? null : { message: 'Nenhum registro', code: 'PGRST116' });
    if (this.modo === 'maybe') return resp(out[0] || null);
    return resp(out);
  };
  P.then = function (ok, err) { return this.executar().then(ok, err); };
  P.catch = function (f) { return this.executar().catch(f); };

  const ouvintes = [];
  const auth = {
    getSession: () => resp({ session: SESSION }),
    getUser: () => resp({ user: USER }),
    signInWithPassword: () => { setTimeout(() => ouvintes.forEach(f => f('SIGNED_IN', SESSION)), 0); return resp({ user: USER, session: SESSION }); },
    signUp: () => resp({ user: USER, session: SESSION }),
    signOut: () => resp(null),
    resetPasswordForEmail: () => resp({}),
    updateUser: () => resp({ user: USER }),
    refreshSession: () => resp({ session: SESSION, user: USER }),
    onAuthStateChange: f => { ouvintes.push(f); setTimeout(() => f('INITIAL_SESSION', SESSION), 0); return { data: { subscription: { unsubscribe() {} } } }; }
  };
  const canal = { on() { return canal; }, subscribe() { return canal; }, unsubscribe() {} };
  const cliente = { auth, from: t => new Query(t), rpc: () => resp(null), channel: () => canal, removeChannel() {}, storage: { from: () => ({ upload: () => resp({}), getPublicUrl: () => ({ data: { publicUrl: '' } }), remove: () => resp({}) }) } };
  window.supabase = { createClient: () => cliente };
  window.__DEMO_DB__ = { limpar() { Object.keys(localStorage).filter(k => k.startsWith(PREF)).forEach(k => localStorage.removeItem(k)); location.reload(); } };
})();
