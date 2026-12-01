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
}