public class ProdutosService {
    private Produto[] produtos;
    private int total;

    public ProdutosService(int capacidade) {
        this.produtos = new Produto[capacidade];
        this.total = 0;
    }

    public boolean cadastrar(Produto produto) {
        if (total >= produtos.length) {
            System.out.println("Limite de produtos atingido.");
            return false;
        }
        if (buscarPorNome(produto.getNome()) != null) {
            System.out.println("Produto já cadastrado: " + produto.getNome());
            return false;
        }
        produtos[total++] = produto;
        return true;
    }

    public Produto buscarPorNome(String nome) {
        for (int i = 0; i < total; i++) {
            if (produtos[i].getNome().equalsIgnoreCase(nome)) {
                return produtos[i];
            }
        }
        return null;
    }

    public void listarProdutos() {
        System.out.println("=== PRODUTOS ===");
        for (int i = 0; i < total; i++) {
            produtos[i].exibirResumo();
        }
    }
}