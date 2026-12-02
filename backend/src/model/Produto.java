public class Produto {
    private String nome;
    private int quantidade;
    private int EstoqueMinimo;
    private int EstoqueMaximo;
            


    public Produto(String nome, int quantidade, int EstoqueMinimo, int EstoqueMaximo) {
        this.nome = nome;
        this.quantidade = quantidade;
        this.EstoqueMinimo = EstoqueMinimo;
        this.EstoqueMaximo = EstoqueMaximo;

    }

    // Construtor sobrecarregado (padrao: minimo 10, maximo 100)
    public Produto(String nome, int quantidade) {
        this(nome, quantidade, 10, 100);
    }

    public boolean estaAbaixoDoMinimo() {
        return quantidade < EstoqueMinimo;
    }

    public String getNome() {
        return nome;
    }

    public int getQuantidade() {
        return quantidade;
    }

    public void setQuantidade(int quantidade) {
        this.quantidade = quantidade;
    }

    public int getEstoqueMinimo() {
        return EstoqueMinimo;
    }

    public int getEstoqueMaximo() {
        return EstoqueMinimo;
    }

    public void exibirResumo() {
        String alerta = estaAbaixoDoMinimo() ? " [ALERTA: ESTOQUE MINIMO]" : " [OK]";
        System.out.println(nome + " | Qtd: " + quantidade +
                " | Min: " + EstoqueMinimo + " | Max: " + EstoqueMaximo + alerta);

   
}
}

