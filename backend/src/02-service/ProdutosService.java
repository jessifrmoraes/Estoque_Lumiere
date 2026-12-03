import java.util.ArrayList;

public class ProdutosService {

    private ArrayList<Produto> produtos = new ArrayList<>();

        // CREATE - Cadastrar produto
            public void cadastrarProduto(Produto produto) {
                    produtos.add(produto);
                        }

                            // READ - Listar produtos
                                public ArrayList<Produto> listarProdutos() {
                                        return produtos;
                                            }

                                                // READ - Buscar produto pelo nome
                                                    public Produto buscarProduto(String nome) {

                                                            for (Produto produto : produtos) {
                                                                        if (produto.getNome().equalsIgnoreCase(nome)) {
                                                                                        return produto;
                                                                                                    }
                                                                                                            }

                                                                                                                    return null;
                                                                                                                        }

                                                                                                                            // UPDATE - Editar produto
                                                                                                                                public boolean editarProduto(String nome, String novoNome,
                                                                                                                                                                 int quantidade, int estoqueMinimo,
                                                                                                                                                                                                  int estoqueMaximo) {

                                                                                                                                                                                                          Produto produto = buscarProduto(nome);

                                                                                                                                                                                                                  if (produto != null) {

                                                                                                                                                                                                                              produto.setNome(novoNome);
                                                                                                                                                                                                                                          produto.setQuantidade(quantidade);
                                                                                                                                                                                                                                                      produto.setEstoqueMinimo(estoqueMinimo);
                                                                                                                                                                                                                                                                  produto.setEstoqueMaximo(estoqueMaximo);

                                                                                                                                                                                                                                                                              return true;
                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                              return false;
                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                      // DELETE - Excluir produto
                                                                                                                                                                                                                                                                                                          public boolean excluirProduto(String nome) {

                                                                                                                                                                                                                                                                                                                  Produto produto = buscarProduto(nome);

                                                                                                                                                                                                                                                                                                                          if (produto != null) {
                                                                                                                                                                                                                                                                                                                                      produtos.remove(produto);
                                                                                                                                                                                                                                                                                                                                                  return true;
                                                                                                                                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                                                                                                                                                  return false;
                                                                                                                                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                                                                                                                                          // Listar produtos abaixo do estoque minimo
                                                                                                                                                                                                                                                                                                                                                                              public ArrayList<Produto> listarEstoqueBaixo() {

                                                                                                                                                                                                                                                                                                                                                                                      ArrayList<Produto> estoqueBaixo = new ArrayList<>();

                                                                                                                                                                                                                                                                                                                                                                                              for (Produto produto : produtos) {

                                                                                                                                                                                                                                                                                                                                                                                                          if (produto.getQuantidade() < produto.getEstoqueMinimo()) {
                                                                                                                                                                                                                                                                                                                                                                                                                          estoqueBaixo.add(produto);
                                                                                                                                                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                                                                                                                                                              }

                                                                                                                                                                                                                                                                                                                                                                                                                                                      return estoqueBaixo;
                                                                                                                                                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                                                                                                                                                          }