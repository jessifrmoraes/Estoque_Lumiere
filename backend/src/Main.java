
import model.Estoquista;
import model.Gerente;
import model.Produto;
import model.Usuario;
import service.EstoqueService;
import service.ProdutosService;

public class Main {

    public static void main(String[] args) {

        Gerente gerente = new Gerente("Ana", "ana@email.com", "1234");
        Estoquista estoquista = new Estoquista("Julia", "julia@email.com", "123");

        ProdutosService produtosService = new ProdutosService();
        EstoqueService estoqueService = new EstoqueService(500);

        // Login e polimorfismo
        Usuario[] usuarios = {gerente, estoquista};

        String[] senhas = {"1234", "123"};

        for (int i = 0; i < usuarios.length; i++) {

            if (usuarios[i].autenticar(senhas[i])) {
                usuarios[i].exibirInformacoes();
                usuarios[i].acessarSistema();
                System.out.println();
            }
        }

        // Gerente cadastra produtos
        gerente.cadastrarProduto(
            new Produto("Batom", 50, 10, 100),
            produtosService
        );

        gerente.cadastrarProduto(
            new Produto("Base", 8, 2, 50),
            produtosService
        );

        // Busca produtos
        Produto batom = produtosService.buscarPorNome("Batom");
        Produto base = produtosService.buscarPorNome("Base");

        // Estoquista registra entradas e saídas
        estoquista.registarEntrada(batom, 20, estoqueService);
        estoquista.registarSaida(batom, 5, estoqueService);

        estoquista.registarSaida(base, 50, estoqueService);
        estoquista.registarEntrada(base, 200, estoqueService);

        // Exibe produtos e movimentações
        System.out.println("=== PRODUTOS ===");
        for (Produto produto : produtosService.listarProdutos()) {
            System.out.println(
                produto.getNome() + " - Quantidade: " + produto.getQuantidade()
            );
        }

        estoqueService.exibirRelatorio();
    }
}
