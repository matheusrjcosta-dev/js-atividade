var btnConsultar = document.getElementById("consultar");

btnConsultar.addEventListener("click", function() {

    var tbody = document.getElementById("corpo-tabela");
    tbody.innerHTML = "";

    var listaAlunos = mostrarAlunos();

    listaAlunos.forEach(function(aluno) {
        var linha = adicionarAlunoNaTabela(aluno.nome, aluno.notaTrabalho, aluno.notaProva);
        
    });

});
const nome = document.getElementById('nome').value.trim();
const notaTrabalho = parseFloat(document.getElementById('nota-trabalho').value);
const notaProva = parseFloat(document.getElementById('nota-prova').value);

