const botao = document.getElementById('btn');
const mensagem = document.getElementById('mensagem');

if (botao && mensagem) {
  botao.addEventListener('click', () => {
    mensagem.textContent = 'Você clicou no botão!';
  });
}
