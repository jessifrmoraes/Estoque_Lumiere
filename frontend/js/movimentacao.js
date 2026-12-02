const API_PRODUTOS = "/api/produtos";
const API_MOVIMENTACOES = "/api/movimentacoes";

const formulario = document.getElementById("formMovimentacao");
const mensagem = document.getElementById("mensagem");
const listaMovimentacoes = document.getElementById("listaMovimentacoes");

let produtos = [];
let movimentacoes = [];

// CARREGAR PRODUTOS

async function carregarProdutos() {

        try {

                const resposta = await fetch(API_PRODUTOS);

                if (!resposta.ok) {
                        throw new Error("Erro ao consultar produtos");
                }

                produtos = await resposta.json();

                const select = document.getElementById("produto");

                select.innerHTML = `
                                                                            <option value="">
                                                                                            Selecione um produto
                                                                                                        </option>
                                                                                                                `;

                for (const produto of produtos) {

                        const opcao = document.createElement("option");

                        opcao.value = produto.nome;

                        opcao.textContent =
                                produto.nome + " - Estoque: " + produto.quantidade;

                        select.appendChild(opcao);

                }

        } catch (erro) {

                mostrarMensagem("Erro ao carregar produtos.", true);

        }
}

// CARREGAR MOVIMENTACOES

async function carregarMovimentacoes() {

        try {

                const resposta = await fetch(API_MOVIMENTACOES);

                if (!resposta.ok) {
                        throw new Error("Erro ao consultar movimentações");
                }

                movimentacoes = await resposta.json();

                exibirMovimentacoes(movimentacoes);

        } catch (erro) {

                listaMovimentacoes.innerHTML = `
                                                                                                                                                                                                                                                                                                <tr>
                                                                                                                                                                                                                                                                                                                <td colspan="5">
                                                                                                                                                                                                                                                                                                                                    Erro ao carregar movimentações.
                                                                                                                                                                                                                                                                                                                                                    </td>
                                                                                                                                                                                                                                                                                                                                                                </tr>
                                                                                                                                                                                                                                                                                                                                                                        `;

        }
}

// REGISTRAR MOVIMENTACAO

formulario.addEventListener("submit", async function (event) {

        event.preventDefault();

        const nome = document.getElementById("produto").value;

        const tipo = document.getElementById("tipo").value;

        const quantidade = Number(
                document.getElementById("quantidade").value
        );

        const data = document.getElementById("data").value;

        const observacao = document.getElementById("observacao")
                .value.trim();

        if (nome === "" || tipo === "" || data === "") {

                mostrarMensagem("Preencha os campos obrigatórios.", true);

                return;
        }

        if (!Number.isInteger(quantidade) || quantidade <= 0) {

                mostrarMensagem("Informe uma quantidade válida.", true);

                return;
        }

        const produto = produtos.find(function (item) {

                return item.nome === nome;

        });

        if (!produto) {

                mostrarMensagem("Produto não encontrado.", true);

                return;
        }

        if (tipo === "Saída" && quantidade > produto.quantidade) {

                mostrarMensagem("Quantidade superior ao estoque disponível.", true);

                return;
        }

        const dados = new URLSearchParams();

        dados.append("produto", nome);
        dados.append("tipo", tipo);
        dados.append("quantidade", quantidade);
        dados.append("data", data);
        dados.append("observacao", observacao);

        try {

                const resposta = await fetch(API_MOVIMENTACOES, {

                        method: "POST",

                        body: dados

                });

                const resultado = await resposta.json();

                if (resposta.ok) {

                        formulario.reset();

                        preencherData();

                        mostrarMensagem(resultado.mensagem, false);

                        await carregarProdutos();

                        await carregarMovimentacoes();

                } else {

                        mostrarMensagem(resultado.mensagem, true);

                }

        } catch (erro) {

                mostrarMensagem("Erro ao registrar movimentação.", true);

        }

});

// EXIBIR HISTORICO

function exibirMovimentacoes(lista) {

        listaMovimentacoes.innerHTML = "";

        if (lista.length === 0) {

                listaMovimentacoes.innerHTML = `
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <tr>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                <td colspan="5">
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    Nenhuma movimentação encontrada.
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    </td>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </tr>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        `;

                return;
        }

        for (const movimentacao of lista) {

                const linha = document.createElement("tr");

                const colunaData = document.createElement("td");

                colunaData.textContent = formatarData(movimentacao.data);

                linha.appendChild(colunaData);

                const colunaProduto = document.createElement("td");

                colunaProduto.textContent = movimentacao.produto;

                linha.appendChild(colunaProduto);

                const colunaTipo = document.createElement("td");

                const status = document.createElement("span");

                if (movimentacao.tipo === "Entrada") {

                        status.className = "status status-entrada";

                } else {

                        status.className = "status status-saida";

                }

                status.textContent = movimentacao.tipo;

                colunaTipo.appendChild(status);

                linha.appendChild(colunaTipo);

                const colunaQuantidade = document.createElement("td");

                colunaQuantidade.textContent = movimentacao.quantidade;

                linha.appendChild(colunaQuantidade);

                const colunaObservacao = document.createElement("td");

                colunaObservacao.textContent =
                        movimentacao.observacao || "-";

                linha.appendChild(colunaObservacao);

                listaMovimentacoes.appendChild(linha);

        }

}

// FILTRAR MOVIMENTACOES

function filtrarMovimentacoes() {

        const pesquisa = document.getElementById("pesquisa")
                .value.toLowerCase().trim();

        const tipo = document.getElementById("filtroTipo").value;

        const resultado = movimentacoes.filter(function (item) {

                const produtoEncontrado =
                        item.produto.toLowerCase().includes(pesquisa);

                const tipoEncontrado =
                        tipo === "" || item.tipo === tipo;

                return produtoEncontrado && tipoEncontrado;

        });

        exibirMovimentacoes(resultado);

}

document.getElementById("botaoPesquisar")
        .addEventListener("click", filtrarMovimentacoes);

document.getElementById("pesquisa")
        .addEventListener("input", filtrarMovimentacoes);

document.getElementById("filtroTipo")
        .addEventListener("change", filtrarMovimentacoes);

// FORMATAR DATA

function formatarData(data) {

        if (!data) {

                return "-";

        }

        const partes = data.split("-");

        if (partes.length === 3) {

                return partes[2] + "/" + partes[1] + "/" + partes[0];

        }

        return data;

}

// PREENCHER DATA ATUAL

function preencherData() {

        const hoje = new Date();

        const ano = hoje.getFullYear();

        const mes = String(hoje.getMonth() + 1).padStart(2, "0");

        const dia = String(hoje.getDate()).padStart(2, "0");

        document.getElementById("data").value =
                ano + "-" + mes + "-" + dia;

}

formulario.addEventListener("reset", function () {

        setTimeout(preencherData, 0);

});

// EXIBIR MENSAGENS

function mostrarMensagem(texto, erro) {

        mensagem.textContent = texto;

        mensagem.style.marginTop = "15px";

        if (erro) {

                mensagem.style.color = "#6B3F46";

        } else {

                mensagem.style.color = "#31552D";

        }

}

// INICIAR PAGINA

preencherData();

carregarProdutos();

carregarMovimentacoes();