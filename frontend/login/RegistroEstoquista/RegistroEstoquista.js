
const API_PRODUTOS = "/api/produtos";
const API_MOVIMENTACOES = "/api/movimentacoes";

const formulario = document.getElementById("formMovimentacao");
const mensagem = document.getElementById("mensagem");
const listaMovimentacoes = document.getElementById("listaMovimentacoes");

const campoProduto = document.getElementById("produto");
const campoTipo = document.getElementById("tipo");
const campoQuantidade = document.getElementById("quantidade");
const campoPesquisa = document.getElementById("pesquisa");

const botoesFiltro = document.querySelectorAll(".aba");

let produtos = [];
let movimentacoes = [];
let tipoSelecionado = "TODAS";

// Mostrar o nome do estoquista
const nomeUsuario = sessionStorage.getItem("nomeUsuario");

document.getElementById("usuario-info").textContent =
    "Olá, " + (nomeUsuario || "Estoquista");

// Botão sair
document.getElementById("btn-sair").addEventListener("click", function () {
    sessionStorage.clear();
    window.location.href = "Login.html";
});

// Carregar produtos disponíveis
async function carregarProdutos() {

    try {

        const resposta = await fetch(API_PRODUTOS);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os produtos.");
        }

        produtos = await resposta.json();

        campoProduto.innerHTML =
            '<option value="">Selecione um produto</option>';

        for (const produto of produtos) {

            const opcao = document.createElement("option");

            opcao.value = produto.nome;

            opcao.textContent =
                produto.nome + " - Estoque: " + produto.quantidade;

            campoProduto.appendChild(opcao);
        }

    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }
}

// Carregar histórico
async function carregarMovimentacoes() {

    try {

        const resposta = await fetch(API_MOVIMENTACOES);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar o histórico.");
        }

        movimentacoes = await resposta.json();

        filtrarMovimentacoes();

    } catch (erro) {

        mostrarMensagem(erro.message, true);

    }
}

// Registrar entrada ou saída
formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

    const nomeProduto = campoProduto.value;
    const tipo = campoTipo.value;
    const quantidade = Number(campoQuantidade.value);

    if (nomeProduto === "" || tipo === "" || quantidade <= 0 ||
        !Number.isInteger(quantidade)) {

        mostrarMensagem("Preencha os campos corretamente.", true);
        return;
    }

    const dados = new URLSearchParams();

    dados.append("produto", nomeProduto);
    dados.append("tipo", tipo);
    dados.append("quantidade", quantidade);

    try {

        const resposta = await fetch(API_MOVIMENTACOES, {
            method: "POST",
            body: dados
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            mostrarMensagem(
                resultado.mensagem || "Não foi possível registrar a movimentação.",
                true
            );
            return;
        }

        formulario.reset();

        mostrarMensagem(
            resultado.mensagem || "Movimentação registrada com sucesso!",
            false
        );

        await carregarProdutos();
        await carregarMovimentacoes();

    } catch (erro) {

        mostrarMensagem("Erro ao conectar com o servidor.", true);

    }

});

// Filtrar histórico
function filtrarMovimentacoes() {

    const pesquisa = campoPesquisa.value.toLowerCase().trim();

    const resultado = movimentacoes.filter(function (item) {

        let nomeProduto = item.produto;

        if (typeof nomeProduto === "object" && nomeProduto !== null) {
            nomeProduto = nomeProduto.nome;
        }

        return nomeProduto.toLowerCase().includes(pesquisa) &&
            (tipoSelecionado === "TODAS" || item.tipo === tipoSelecionado);

    });

    exibirMovimentacoes(resultado);

}

// Exibir histórico na tabela
function exibirMovimentacoes(lista) {

    listaMovimentacoes.innerHTML = "";

    if (lista.length === 0) {

        listaMovimentacoes.innerHTML =
            '<tr><td colspan="5" class="vazio">Nenhuma movimentação encontrada.</td></tr>';

        return;
    }

    for (const item of lista) {

        const linha = document.createElement("tr");

        let nomeProduto = item.produto;
        let nomeResponsavel = item.responsavel;

        if (typeof nomeProduto === "object" && nomeProduto !== null) {
            nomeProduto = nomeProduto.nome;
        }

        if (typeof nomeResponsavel === "object" && nomeResponsavel !== null) {
            nomeResponsavel = nomeResponsavel.nome;
        }

        let data = item.data;

        if (data && data.includes("-")) {
            const partes = data.split("-");
            data = partes[2] + "/" + partes[1] + "/" + partes[0];
        }

        const classeTipo = item.tipo === "ENTRADA" ? "entrada" : "saida";

        linha.innerHTML =
            "<td>" + data + "</td>" +
            "<td>" + nomeProduto + "</td>" +
            '<td><span class="tipo ' + classeTipo + '">' + item.tipo + "</span></td>" +
            "<td>" + item.quantidade + "</td>" +
            "<td>" + (nomeResponsavel || "Não informado") + "</td>";

        listaMovimentacoes.appendChild(linha);

    }

}

// Botões de filtro
botoesFiltro.forEach(function (botao) {

    botao.addEventListener("click", function () {

        botoesFiltro.forEach(function (item) {
            item.classList.remove("ativa");
        });

        botao.classList.add("ativa");

        tipoSelecionado = botao.getAttribute("data-tipo");

        filtrarMovimentacoes();

    });

});

// Pesquisa de produto
campoPesquisa.addEventListener("input", function () {
    filtrarMovimentacoes();
});

// Mostrar mensagens
function mostrarMensagem(texto, erro) {

    mensagem.textContent = texto;

    if (erro) {
        mensagem.style.color = "#b42318";
    } else {
        mensagem.style.color = "#26734d";
    }

}

// Iniciar tela
carregarProdutos();
carregarMovimentacoes();
