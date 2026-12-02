const API = "/api/produtos";

const formulario = document.getElementById("formRelatorio");
const tabela = document.getElementById("listaRelatorio");
const mensagem = document.getElementById("mensagem");

let produtos = [];
let relatorioAtual = [];

// CARREGAR PRODUTOS

async function carregarProdutos() {

    try {

        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao consultar produtos");
        }

        produtos = await resposta.json();

        atualizarIndicadores();

        gerarRelatorio();

    } catch (erro) {

        mostrarMensagem("Erro ao carregar os produtos.", true);

    }

}

// ATUALIZAR INDICADORES

function atualizarIndicadores() {

    let totalUnidades = 0;
    let abaixoMinimo = 0;
    let acimaMaximo = 0;

    for (const produto of produtos) {

        totalUnidades += produto.quantidade;

        if (produto.quantidade < produto.estoqueMinimo) {

            abaixoMinimo++;

        } else if (produto.quantidade > produto.estoqueMaximo) {

            acimaMaximo++;

        }

    }

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("abaixoMinimo").textContent =
        abaixoMinimo;

    document.getElementById("acimaMaximo").textContent =
        acimaMaximo;

}

// GERAR RELATORIO

function gerarRelatorio() {

    const tipo = document.getElementById("tipoRelatorio").value;

    if (tipo === "baixo") {

        relatorioAtual = produtos.filter(function (produto) {

            return produto.quantidade < produto.estoqueMinimo;

        });

    } else if (tipo === "excesso") {

        relatorioAtual = produtos.filter(function (produto) {

            return produto.quantidade > produto.estoqueMaximo;

        });

    } else if (tipo === "normal") {

        relatorioAtual = produtos.filter(function (produto) {

            return produto.quantidade >= produto.estoqueMinimo
                && produto.quantidade <= produto.estoqueMaximo;

        });

    } else {

        relatorioAtual = produtos;

    }

    exibirRelatorio(relatorioAtual);

}

// EXIBIR RELATORIO

function exibirRelatorio(lista) {

    tabela.innerHTML = "";

    if (lista.length === 0) {

        tabela.innerHTML = `
                                                                                                                                                                                                                                                                                                                                                                                <tr>
                                                                                                                                                                                                                                                                                                                                                                                                <td colspan="5">
                                                                                                                                                                                                                                                                                                                                                                                                                    Nenhum produto encontrado.
                                                                                                                                                                                                                                                                                                                                                                                                                                    </td>
                                                                                                                                                                                                                                                                                                                                                                                                                                                </tr>
                                                                                                                                                                                                                                                                                                                                                                                                                                                        `;

        return;

    }

    for (const produto of lista) {

        const linha = document.createElement("tr");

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

        const status = calcularStatus(produto);

        indicador.className = "status " + status.classe;

        indicador.textContent = status.texto;

        colunaStatus.appendChild(indicador);

        linha.appendChild(colunaStatus);

        tabela.appendChild(linha);

    }

}

// CALCULAR STATUS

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

// GERAR RELATORIO AO ENVIAR FORMULARIO

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    gerarRelatorio();

    mostrarMensagem("Relatório gerado com sucesso.", false);

});

// FORMATAR CAMPOS DO CSV

function formatarCSV(valor) {

    let texto = String(valor);

    if (/^[\s]*[=+\-@]/.test(texto)) {

        texto = "'" + texto;

    }

    return '"' + texto.replace(/"/g, '""') + '"';

}

// EXPORTAR RELATORIO CSV

function exportarCSV() {

    if (relatorioAtual.length === 0) {

        mostrarMensagem("Não há produtos para exportar.", true);

        return;

    }

    let csv = "Produto;Quantidade;Estoque Mínimo;Estoque Máximo;Status\n";

    for (const produto of relatorioAtual) {

        const status = calcularStatus(produto);

        const campos = [
            produto.nome,
            produto.quantidade,
            produto.estoqueMinimo,
            produto.estoqueMaximo,
            status.texto
        ];

        csv += campos.map(formatarCSV).join(";") + "\n";

    }

    const arquivo = new Blob(
        ["\uFEFF" + csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(arquivo);

    const link = document.createElement("a");

    link.href = url;

    link.download = "relatorio_lumiere_beauty.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    setTimeout(function () {

        URL.revokeObjectURL(url);

    }, 1000);

    mostrarMensagem("Relatório exportado com sucesso.", false);

}

document.getElementById("botaoExportar")
    .addEventListener("click", exportarCSV);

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

carregarProdutos();