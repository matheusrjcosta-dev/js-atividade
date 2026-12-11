/** Regras e cálculos: este módulo não conhece o DOM. */
export const atividadeModel = {
  somar(a, b) { return a + b; },
  tabuada(numero) { return Array.from({ length: 10 }, (_, i) => `${numero} × ${i + 1} = ${numero * (i + 1)}`); },
  classificarVoto(idade) {
    if (!Number.isFinite(idade) || idade < 0) return 'Informe uma idade válida.';
    if (idade >= 18) return 'Voto obrigatório.';
    if (idade >= 16) return 'Voto opcional.';
    return 'Não pode votar.';
  },
  avaliarMedia(nota1, nota2) {
    const media = (nota1 + nota2) / 2;
    return { media, situacao: media >= 7 ? 'Aprovado' : media >= 5 ? 'Recuperação' : 'Reprovado' };
  },
  autenticar(usuario, senha) { return usuario === 'admin' && senha === '1234'; },
  proximaMensagem(contador) {
    const mensagens = ['Olá!', 'Bem-vindo!', 'Você está aprendendo JavaScript!'];
    const indice = contador % mensagens.length;
    return { mensagem: mensagens[indice], contador: (indice + 1) % mensagens.length };
  }
};
