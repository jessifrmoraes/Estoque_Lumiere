import java.util.ArrayList;

public class RelatorioService {

    private ProdutosService produtosService;

    public RelatorioService(ProdutosService produtosService) {
        this.produtosService = produtosService;
    }

    // Relatorio geral de estoque
    public ArrayList<Produto> relatorioGeral() {
        return produtosService.listarProdutos();
    }

    // Relatorio de produtos abaixo do estoque minimo
    public ArrayList<Produto> relatorioEstoqueBaixo() {
        return produtosService.listarEstoqueBaixo();
    }

    // Relatorio de produtos acima do estoque maximo
    public ArrayList<Produto> relatorioEstoqueExcesso() {

        ArrayList<Produto> produtosExcesso = new ArrayList<>();

        for (Produto produto : produtosService.listarProdutos()) {

            if (produto.getQuantidade() > produto.getEstoqueMaximo()) {
                produtosExcesso.add(produto);
            }
        }

        return produtosExcesso;
    }

    // Relatorio de produtos com estoque normal
    public ArrayList<Produto> relatorioEstoqueNormal() {

        ArrayList<Produto> produtosNormais = new ArrayList<>();

        for (Produto produto : produtosService.listarProdutos()) {

            if (produto.getQuantidade() >= produto.getEstoqueMinimo()
                && produto.getQuantidade() <= produto.getEstoqueMaximo()) {

                produtosNormais.add(produto);
            }
        }

        return produtosNormais;
    }
}
