const API = "/api/produtos";

const formulario = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");
const mensagem = document.getElementById("mensagem");

let produtos = [];

// LISTAR PRODUTOS

async function carregarProdutos() {

        try {

                const resposta = await fetch(API);

                if (!resposta.ok) {
                        throw new Error("Erro ao carregar produtos");
                }

                produtos = await resposta.json();

                exibirProdutos(produtos);

        } catch (erro) {

                mostrarMensagem("Erro ao carregar os produtos.", true);

        }
}

// EXIBIR PRODUTOS NA TABELA

function exibirProdutos(lista) {

        listaProdutos.innerHTML = "";

        if (lista.length === 0) {

                listaProdutos.innerHTML = `
                                                                                                    <tr>
                                                                                                                    <td colspan="6">
                                                                                                                                        Nenhum produto encontrado.
                                                                                                                                                        </td>
                                                                                                                                                                    </tr>
                                                                                                                                                                            `;

                return;
        }

        for (const produto of lista) {

                const linha = document.createElement("tr");

                const status = calcularStatus(produto);

                const valores = [
                        produto.nome,
                        produto.quantidade,
                        produto.estoqueMinimo,
                        produto.estoqueMaximo
                ];

                for (const valor of valores) {

                        const coluna = document.createElement("td");

                        coluna.textContent = valor;

                        linha.appendChild(coluna);

                }

                const colunaStatus = document.createElement("td");

                const indicador = document.createElement("span");

                indicador.className = "status " + status.classe;
                indicador.textContent = status.texto;

                colunaStatus.appendChild(indicador);

                linha.appendChild(colunaStatus);

                const colunaAcoes = document.createElement("td");

                const acoes = document.createElement("div");

                acoes.className = "acoes";

                const botaoEditar = document.createElement("button");

                botaoEditar.textContent = "Editar";
                botaoEditar.className = "botao-editar";

                botaoEditar.onclick = function () {

                        editarProduto(produto);

                };

                const botaoExcluir = document.createElement("button");

                botaoExcluir.textContent = "Excluir";
                botaoExcluir.className = "botao-excluir";

                botaoExcluir.onclick = function () {

                        excluirProduto(produto.nome);

                };

                acoes.appendChild(botaoEditar);
                acoes.appendChild(botaoExcluir);

                colunaAcoes.appendChild(acoes);

                linha.appendChild(colunaAcoes);

                listaProdutos.appendChild(linha);

        }
}

// CALCULAR STATUS DO ESTOQUE

function calcularStatus(produto) {

        if (produto.quantidade < produto.estoqueMinimo) {

                return {
                        texto: "Estoque baixo",
                        classe: "status-critico"
                };

        } else if (produto.quantidade > produto.estoqueMaximo) {

                return {
                        texto: "Estoque excedente",
                        classe: "status-atencao"
                };

        } else {

                return {
                        texto: "Normal",
                        classe: "status-normal"
                };

        }
}

// CADASTRAR OU ATUALIZAR PRODUTO

formulario.addEventListener("submit", async function (event) {

        event.preventDefault();

        const nomeOriginal = document.getElementById("nomeOriginal").value;

        const nome = document.getElementById("nome").value.trim();

        const quantidade = Number(
                document.getElementById("quantidade").value
        );

        const estoqueMinimo = Number(
                document.getElementById("estoqueMinimo").value
        );

        const estoqueMaximo = Number(
                document.getElementById("estoqueMaximo").value
        );

        if (nome === "") {

                mostrarMensagem("Informe o nome do produto.", true);

                return;
        }

        if (quantidade < 0 || estoqueMinimo < 0 || estoqueMaximo < 0) {

                mostrarMensagem("Os valores não podem ser negativos.", true);

                return;
        }

        if (estoqueMinimo > estoqueMaximo) {

                mostrarMensagem(
                        "O estoque mínimo não pode ser maior que o máximo.",
                        true
                );

                return;
        }

        const dados = new URLSearchParams();

        dados.append("nome", nome);
        dados.append("quantidade", quantidade);
        dados.append("estoqueMinimo", estoqueMinimo);
        dados.append("estoqueMaximo", estoqueMaximo);

        let metodo = "POST";

        if (nomeOriginal !== "") {

                metodo = "PUT";

                dados.append("nomeOriginal", nomeOriginal);

        }

        try {

                const resposta = await fetch(API, {

                        method: metodo,

                        body: dados

                });

                const resultado = await resposta.json();

                if (resposta.ok) {

                        limparFormulario();

                        mostrarMensagem(resultado.mensagem, false);

                        carregarProdutos();

                } else {

                        mostrarMensagem(resultado.mensagem, true);

                }

        } catch (erro) {

                mostrarMensagem("Erro ao salvar o produto.", true);

        }

});

// EDITAR PRODUTO

function editarProduto(produto) {

        document.getElementById("nomeOriginal").value = produto.nome;

        document.getElementById("nome").value = produto.nome;

        document.getElementById("quantidade").value = produto.quantidade;

        document.getElementById("estoqueMinimo").value =
                produto.estoqueMinimo;

        document.getElementById("estoqueMaximo").value =
                produto.estoqueMaximo;

        document.getElementById("tituloFormulario").textContent =
                "Editar Produto";

        document.getElementById("botaoSalvar").textContent =
                "Salvar Alterações";

        document.getElementById("botaoCancelar").hidden = false;

        window.scrollTo(0, 0);

}

// EXCLUIR PRODUTO

async function excluirProduto(nome) {

        const confirmar = confirm(
                "Deseja realmente excluir o produto " + nome + "?"
        );

        if (!confirmar) {

                return;

        }

        const dados = new URLSearchParams();

        dados.append("nome", nome);

        try {

                const resposta = await fetch(API, {

                        method: "DELETE",

                        body: dados

                });

                const resultado = await resposta.json();

                if (resposta.ok) {

                        limparFormulario();

                        mostrarMensagem(resultado.mensagem, false);

                        carregarProdutos();

                } else {

                        mostrarMensagem(resultado.mensagem, true);

                }

        } catch (erro) {

                mostrarMensagem("Erro ao excluir o produto.", true);

        }

}

// PESQUISAR PRODUTOS

function pesquisarProdutos() {

        const pesquisa = document.getElementById("pesquisa")
                .value.toLowerCase().trim();

        const resultado = produtos.filter(function (produto) {

                return produto.nome.toLowerCase().includes(pesquisa);

        });

        exibirProdutos(resultado);

}

document.getElementById("botaoPesquisar")
        .addEventListener("click", pesquisarProdutos);

document.getElementById("pesquisa")
        .addEventListener("input", pesquisarProdutos);

// LIMPAR FORMULARIO

function limparFormulario() {

        formulario.reset();

        document.getElementById("nomeOriginal").value = "";

        document.getElementById("tituloFormulario").textContent =
                "Cadastrar Produto";

        document.getElementById("botaoSalvar").textContent =
                "Cadastrar Produto";

        document.getElementById("botaoCancelar").hidden = true;

        mensagem.textContent = "";

}

document.getElementById("botaoCancelar")
        .addEventListener("click", limparFormulario);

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

// CARREGAR PRODUTOS AO ABRIR A PAGINA

carregarProdutos();