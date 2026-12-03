import java.util.ArrayList;

public class DashboardService {

    private ProdutosService produtosService;
    private EstoqueService estoqueService;

    public DashboardService(ProdutosService produtosService,
                            EstoqueService estoqueService) {

        this.produtosService = produtosService;
        this.estoqueService = estoqueService;
    }

    // Total de produtos cadastrados
    public int totalProdutos() {
        return produtosService.listarProdutos().size();
    }

    // Total de unidades em estoque
    public int totalUnidades() {

        int total = 0;

        for (Produto produto : produtosService.listarProdutos()) {
            total += produto.getQuantidade();
        }

        return total;
    }

    // Total de unidades que entraram no estoque
    public int totalEntradas() {

        int total = 0;

        for (Movimentacao movimentacao : estoqueService.listarMovimentacoes()) {

            if (movimentacao.getTipo().equals("Entrada")) {
                total += movimentacao.getQuantidade();
            }
        }

        return total;
    }

    // Total de unidades que sairam do estoque
    public int totalSaidas() {

        int total = 0;

        for (Movimentacao movimentacao : estoqueService.listarMovimentacoes()) {

            if (movimentacao.getTipo().equals("Saída")) {
                total += movimentacao.getQuantidade();
            }
        }

        return total;
    }

    // Total de produtos abaixo do estoque minimo
    public int totalEstoqueBaixo() {
        return produtosService.listarEstoqueBaixo().size();
    }

    // Lista de produtos abaixo do estoque minimo
    public ArrayList<Produto> listarEstoqueBaixo() {
        return produtosService.listarEstoqueBaixo();
    }
}