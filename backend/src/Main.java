<<<<<<< HEAD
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

        ProdutosService produtosService = new ProdutosService(100);
        EstoqueService estoqueService = new EstoqueService(500);

        // Login + polimorfismo: cada perfil responde do seu jeito
        Usuario[] usuarios = { gerente, estoquista };
        String[] senhas = { "1234", "123" };
        for (int i = 0; i < usuarios.length; i++) {
            if (usuarios[i].autenticar(senhas[i])) {
                usuarios[i].exibirInformacoes();
                usuarios[i].acessarSistema();
            }
        }

        // Gerente cadastra
        gerente.cadastrarProduto(new Produto("Batom", 50, 10, 100), produtosService);
        gerente.cadastrarProduto(new Produto("Base", 8), produtosService);

        Produto batom = produtosService.buscarPorNome("Batom");
        Produto base = produtosService.buscarPorNome("Base");

        // Estoquista movimenta
        estoquista.registarEntrada(batom, 20, estoqueService);
        estoquista.registarSaida(batom, 5, estoqueService);
        estoquista.registarSaida(base, 50, estoqueService);    // recusada
        estoquista.registarEntrada(base, 200, estoqueService); // recusada

        produtosService.listarProdutos();
        estoqueService.exibirRelatorio();
    }
=======
public class Main {

        public static void main(String[] args) {

                Gerente gerente = new Gerente("Ana", "ana@email.com", "1234");

                        Estoquista estoquista = new Estoquista("Julai", "julia@emial.com", "123");

                                ProdutosService produtos = new ProdutosService();

                                        EstoqueService estoque = new EstoqueService(500);

                                                Usuario[] usuarios = {gerente, estoquista};

                                                        for (int i = 0; i < usuarios.length; i++) {

                                                                    usuarios[i].exibirInformacoes();
                                                                                usuarios[i].acessarSistema();

                                                                                            System.out.println();
                                                                                                    }
                                                                                                        }
                                                                                                        }
>>>>>>> 88d414905a72f404922eddf58f57444b104a77fb
}