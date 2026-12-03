import java.util.ArrayList;
import java.time.LocalDate;

public class EstoqueService {

    private ArrayList<Movimentacao> movimentacoes = new ArrayList<>();

    // Registrar entrada de produtos
    public boolean registarEntrada(Produto produto, int quantidade,
                                   Usuario responsavel) {

        if (produto == null || quantidade <= 0) {
            return false;
        }

        produto.setQuantidade(produto.getQuantidade() + quantidade);

        Movimentacao movimentacao = new Movimentacao(
            produto,
            "Entrada",
            quantidade,
            LocalDate.now().toString(),
            responsavel,
            "Entrada de estoque"
        );

        movimentacoes.add(movimentacao);

        return true;
    }

    // Registrar saida de produtos
    public boolean registarSaida(Produto produto, int quantidade,
                                 Usuario responsavel) {

        if (produto == null || quantidade <= 0) {
            return false;
        }

        if (quantidade > produto.getQuantidade()) {
            return false;
        }

        produto.setQuantidade(produto.getQuantidade() - quantidade);

        Movimentacao movimentacao = new Movimentacao(
            produto,
            "Saída",
            quantidade,
            LocalDate.now().toString(),
            responsavel,
            "Saída de estoque"
        );

        movimentacoes.add(movimentacao);

        return true;
    }

    // Consultar historico de movimentacoes
    public ArrayList<Movimentacao> listarMovimentacoes() {
        return movimentacoes;
    }
}
