/** Apresentação e acesso ao DOM: sem regras de negócio. */
export const atividadeView = {
  form(area, titulo, campos, botao = 'Executar') {
    area.innerHTML = `<section class="card"><h2>${titulo}</h2><form>${campos.map(c => `<label>${c.label}<input name="${c.name}" type="${c.type || 'number'}" ${c.required === false ? '' : 'required'} ${c.step ? `step="${c.step}"` : ''} ${c.min !== undefined ? `min="${c.min}"` : ''} placeholder="${c.placeholder || ''}"></label>`).join('')}<button type="submit">${botao}</button></form><p class="resultado" aria-live="polite"></p></section>`;
  },
  mostrar(area, texto) { const saida = area.querySelector('.resultado'); if (saida) saida.textContent = texto; },
  mostrarLista(area, itens) { const saida = area.querySelector('.resultado'); if (saida) { saida.replaceChildren(); const lista = document.createElement('ul'); itens.forEach(item => { const li = document.createElement('li'); li.textContent = item; lista.append(li); }); saida.append(lista); } }
};
