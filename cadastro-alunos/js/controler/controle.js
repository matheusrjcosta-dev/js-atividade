
const formAluno = document.getElementById('form-aluno');
const corpoTabela = document.getElementById('corpo-tabela');

function criarBotaoExcluir(linhaElemento) {
    const botao = document.createElement('button');

    botao.type = 'button';
    botao.textContent = 'Excluir';
    botao.classList.add('btn-excluir');

    botao.addEventListener('click', function () {
        const nomeAluno = linhaElemento.cells[0].textContent;

        const confirmacao = confirm(
            `Tem certeza que deseja excluir o aluno ${nomeAluno}?`
        );

        if (confirmacao) {
            linhaElemento.remove();
            alert(`Aluno ${nomeAluno} excluído com sucesso!`);
        }
    });

    return botao;
}

formAluno.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();

    const campoTrabalho = document.getElementById('nota-trabalho');
    const campoProva = document.getElementById('nota-prova');

    const notaTrabalho = parseFloat(campoTrabalho.value);
    const notaProva = parseFloat(campoProva.value);

    if (
        nome === "" ||
        campoTrabalho.value === "" ||
        campoProva.value === ""
    ) {
        alert("Preencha todos os campos!");
        return;
    }

    adicionarAlunoNaTabela(nome, notaTrabalho, notaProva);

    alert("Aluno cadastrado com sucesso!");

    formAluno.reset();
});

