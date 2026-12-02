import java.util.ArrayList;

public class ProdutosController {

    private ProdutosService service;

        public ProdutosController(ProdutosService service) {
                this.service = service;
                    }

                        // CREATE - Cadastrar produto
                            public void cadastrar(String nome, int quantidade,
                                                      int estoqueMinimo, int estoqueMaximo) {

                                                              Produto produto = new Produto(nome, quantidade,
                                                                                                    estoqueMinimo, estoqueMaximo);

                                                                                                            service.cadastrarProduto(produto);
                                                                                                                }

                                                                                                                    // READ - Listar produtos
                                                                                                                        public ArrayList<Produto> listar() {
                                                                                                                                return service.listarProdutos();
                                                                                                                                    }

                                                                                                                                        // READ - Buscar produto
                                                                                                                                            public Produto buscar(String nome) {
                                                                                                                                                    return service.buscarProduto(nome);
                                                                                                                                                        }

                                                                                                                                                            // UPDATE - Editar produto
                                                                                                                                                                public boolean editar(String nome, String novoNome,
                                                                                                                                                                                          int quantidade, int estoqueMinimo,
                                                                                                                                                                                                                    int estoqueMaximo) {

                                                                                                                                                                                                                            return service.editarProduto(nome, novoNome,
                                                                                                                                                                                                                                                                 quantidade, estoqueMinimo,
                                                                                                                                                                                                                                                                                                      estoqueMaximo);
                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                              // DELETE - Excluir produto
                                                                                                                                                                                                                                                                                                                  public boolean excluir(String nome) {
                                                                                                                                                                                                                                                                                                                          return service.excluirProduto(nome);
                                                                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                                                                  // Consultar produtos com estoque baixo
                                                                                                                                                                                                                                                                                                                                      public ArrayList<Produto> estoqueBaixo() {
                                                                                                                                                                                                                                                                                                                                              return service.listarEstoqueBaixo();
                                                                                                                                                                                                                                                                                                                                                  }
                                                                                                                                                                                                                                                                                                                                                  }