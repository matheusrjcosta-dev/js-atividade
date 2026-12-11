import { atividadeModel as model } from '../models/atividadeModel.js';
import { atividadeView as view } from '../views/atividadeView.js';

const area = document.querySelector('#atividade');
let contador = 0;
function bind(handler) {
  area.querySelector('form')?.addEventListener('submit', event => {
    event.preventDefault();
    const dados = Object.fromEntries(new FormData(event.currentTarget));
    handler(dados);
  });
}
const atividades = {
  soma() { view.form(area, 'Soma de dois números', [{ label: 'Primeiro número', name: 'a', step: 'any' }, { label: 'Segundo número', name: 'b', step: 'any' }]); bind(d => view.mostrar(area, `Resultado: ${model.somar(Number(d.a), Number(d.b))}`)); },
  tabuada() { view.form(area, 'Tabuada', [{ label: 'Número inteiro', name: 'numero', step: '1' }]); bind(d => view.mostrarLista(area, model.tabuada(Number(d.numero)))); },
  voto() { view.form(area, 'Verificar idade para voto', [{ label: 'Idade', name: 'idade', min: 0, step: '1' }]); bind(d => view.mostrar(area, model.classificarVoto(Number(d.idade)))); },
  notas() { view.form(area, 'Média de duas notas', [{ label: 'Nota 1', name: 'n1', min: 0, max: 10, step: 'any' }, { label: 'Nota 2', name: 'n2', min: 0, max: 10, step: 'any' }]); bind(d => { const r = model.avaliarMedia(Number(d.n1), Number(d.n2)); view.mostrar(area, `Média: ${r.media.toFixed(1)} — ${r.situacao}.`); }); },
  login() { view.form(area, 'Verificação de acesso', [{ label: 'Usuário', name: 'usuario', type: 'text' }, { label: 'Senha', name: 'senha', type: 'password' }], 'Entrar'); bind(d => view.mostrar(area, model.autenticar(d.usuario, d.senha) ? 'Acesso permitido.' : 'Acesso negado.')); },
  cliques() { area.innerHTML = '<section class="card"><h2>Mensagens por clique</h2><button type="button" id="clique">Clique aqui</button><p class="resultado" aria-live="polite">Clique para começar.</p></section>'; area.querySelector('#clique').addEventListener('click', () => { const r = model.proximaMensagem(contador); contador = r.contador; view.mostrar(area, r.mensagem); }); },
  eventos() { area.innerHTML = '<section class="card"><h2>Evento de clique</h2><button type="button" id="clique">Clique aqui</button><p class="resultado" aria-live="polite"></p></section>'; area.querySelector('#clique').addEventListener('click', () => view.mostrar(area, 'Parabéns, você clicou no botão!')); }
};
const links = document.querySelectorAll('[data-atividade]');
function abrir(nome) {
  const render = atividades[nome];
  if (!render) return;
  links.forEach(link => link.setAttribute('aria-current', String(link.dataset.atividade === nome)));
  render();
}
links.forEach(link => link.addEventListener('click', event => { event.preventDefault(); const nome = link.dataset.atividade; history.pushState({ nome }, '', `#${nome}`); abrir(nome); }));
window.addEventListener('popstate', () => abrir(location.hash.slice(1) || 'soma'));
abrir(location.hash.slice(1) || 'soma');
