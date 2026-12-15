/* Dados de exemplo do restaurante (gerados com datas do mês atual) */
(function () {
  const hoje = new Date(), d = n => { const x = new Date(hoje); x.setDate(x.getDate() - n); return x.toISOString().slice(0, 10); };
  const SAI = ['Carnes e frios','Hortifrúti','Mercearia','Bebidas','Pães e padaria','Gás','Descartáveis e embalagens','Salários','Diárias e extras','Vale-transporte e encargos','Aluguel','Energia','Água','Internet e telefone','Taxas de maquininha e apps','Manutenção e equipamentos','Limpeza','Marketing','Impostos','Contador','Retirada do dono','Outras despesas'];
  const ENT = ['Salão (almoço)','Marmitex','Lanchonete','Delivery próprio','iFood e apps','Encomendas e eventos','Outras entradas'];
  const catId = (tipo, nome) => tipo === 'saida' ? 's' + SAI.indexOf(nome) : 'e' + ENT.indexOf(nome);
  const L = []; let k = 0;
  const add = (tipo, dias, valor, cat, forma, descr, canal) => L.push({ id: 'demo' + (k++), empresa_id: 'emp-demo', tipo, valor, data: d(dias), cat: catId(tipo, cat), forma, canal: canal || null, forn: null, descr, status: 'pago', venc: null, pago_em: null, backup_id: null, excluido: false, criado: Date.now() - dias * 864e5, atualizado_em: new Date(Date.now() - dias * 864e5).toISOString() });
  const ent = [['Salão (almoço)', 'Pix', 1850], ['Marmitex', 'Dinheiro', 620], ['iFood e apps', 'iFood', 940], ['Salão (almoço)', 'Crédito', 1320], ['Delivery próprio', 'Pix', 410], ['Encomendas e eventos', 'Transferência', 1500], ['Lanchonete', 'Débito', 380]];
  for (let i = 0; i < 26; i++) { const e = ent[i % ent.length]; add('entrada', i, Math.round(e[2] * (0.75 + (i % 5) * 0.12)), e[0], e[1], 'Vendas do dia'); }
  const sai = [[1, 780, 'Carnes e frios', 'Pix', 'Açougue'], [2, 320, 'Hortifrúti', 'Dinheiro', 'Feira'], [3, 450, 'Bebidas', 'Boleto', 'Distribuidora'], [5, 2800, 'Aluguel', 'Transferência', 'Aluguel do salão'], [6, 610, 'Energia', 'Boleto', 'Conta de luz'], [8, 180, 'Gás', 'Pix', 'Botijões'], [9, 3600, 'Salários', 'Transferência', 'Folha da equipe'], [11, 240, 'Descartáveis e embalagens', 'Pix', 'Embalagens marmitex'], [12, 690, 'Mercearia', 'Débito', 'Atacadão'], [15, 310, 'Taxas de maquininha e apps', 'Débito', 'Taxas iFood'], [18, 150, 'Internet e telefone', 'Boleto', 'Internet'], [20, 520, 'Carnes e frios', 'Pix', 'Açougue']];
  sai.forEach(s => add('saida', s[0], s[1], s[2], s[3], s[4]));
  window.DEMO_SEED = Object.assign(window.DEMO_SEED || {}, {
    membros: [{ user_id: 'demo-user', empresa_id: 'emp-demo', papel: 'admin', empresas: { id: 'emp-demo', nome: 'Restaurante Demonstração', slug: 'cantinho-caseiro' } }],
    lancamentos: L
  });
})();
