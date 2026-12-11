# Atividades JavaScript — MVC

Exercícios introdutórios de JavaScript organizados para separar regras de negócio, interface e interação.

## Executar

Abra `index.html` em um servidor local (módulos ES não funcionam de forma consistente via `file://`). Por exemplo:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`.

## Estrutura

```text
src/
├── controllers/atividadeController.js  # eventos, navegação e coordenação
├── models/atividadeModel.js            # cálculos e regras sem dependência do DOM
└── views/atividadeView.js               # renderização e atualização da interface
index.html                                # ponto de entrada da aplicação MVC
styles.css                                # estilos
```

Os HTMLs dos exercícios originais foram preservados em `legacy/` como referência. A aplicação MVC atual está na raiz; as páginas arquivadas podem ser abertas individualmente e mantêm os scripts relativos. A nova página inicial apresenta versões organizadas dos exercícios principais. Entre as correções aplicadas na versão MVC: tabuada agora multiplica pelo índice correto, soma não usa variável global e as mensagens por clique seguem uma sequência previsível.

## Como ampliar

Adicione a regra pura em `src/models/atividadeModel.js`, crie a renderização/formulário e registre a atividade em `src/controllers/atividadeController.js`. A View não deve conter regra de negócio e o Model não deve acessar o DOM.
