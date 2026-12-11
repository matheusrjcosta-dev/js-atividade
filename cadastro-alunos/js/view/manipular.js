
function criarCelula(texto) {
    const td = document.createElement('td');
    td.textContent = texto;
    return td;
}

function adicionarAlunoNaTabela(nome, notaTrabalho, notaProva) {
    const media = calcularMedia(notaTrabalho, notaProva);


    // 1. Criar a <tr>
    const tr = document.createElement('tr');
    tr.classList.add('linha-aluno');

    // 2. Criar as 5 <td> dinamicamente 
    const tdNome = criarCelula(nome);
    const tdTrabalho = criarCelula(notaTrabalho.toFixed(1));
    const tdProva = criarCelula(notaProva.toFixed(1));
    const tdMedia = criarCelula(media.toFixed(1));
    
    const tdAcoes = document.createElement('td');
    const btnExcluir = criarBotaoExcluir(tr);
    tdAcoes.appendChild(btnExcluir);

    // 3. Inserir cada <td> dentro da <tr> usando appendChild
    tr.appendChild(tdNome);
    tr.appendChild(tdTrabalho);
    tr.appendChild(tdProva);
    tr.appendChild(tdMedia);
    tr.appendChild(tdAcoes);

    // 4. Inserir a <tr> dentro do <tbody>
    corpoTabela.appendChild(tr);
    return tr; // Retorna a linha criada para uso posterior
}
