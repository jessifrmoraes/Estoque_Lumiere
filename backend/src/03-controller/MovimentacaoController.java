import java.util.ArrayList;

public class MovimentacaoController {

    private EstoqueService estoqueService;
    private ProdutosService produtosService;

    public MovimentacaoController(EstoqueService estoqueService,
                                  ProdutosService produtosService) {

        this.estoqueService = estoqueService;
        this.produtosService = produtosService;
    }

    // Registrar entrada de produtos
    public boolean registrarEntrada(String nomeProduto,
                                    int quantidade,
                                    Usuario responsavel) {

        Produto produto = produtosService.buscarProduto(nomeProduto);

        if (produto != null && responsavel != null) {
            return estoqueService.registarEntrada(
                produto, quantidade, responsavel);
        }

        return false;
    }

    // Registrar saida de produtos
    public boolean registrarSaida(String nomeProduto,
                                  int quantidade,
                                  Usuario responsavel) {

        Produto produto = produtosService.buscarProduto(nomeProduto);

        if (produto != null && responsavel != null) {
            return estoqueService.registarSaida(
                produto, quantidade, responsavel);
        }

        return false;
    }

    // Listar historico de movimentacoes
    public ArrayList<Movimentacao> listar() {
        return estoqueService.listarMovimentacoes();
    }
}
