public class Movimentacao {

    private Produto produto;
    private String tipo;
    private int quantidade;
    private String data;
    private Usuario responsavel;
    private String observacao;

    public Movimentacao(Produto produto, String tipo, int quantidade,
                       String data, Usuario responsavel, String observacao) {

        this.produto = produto;
        this.tipo = tipo;
        this.quantidade = quantidade;
        this.data = data;
        this.responsavel = responsavel;
        this.observacao = observacao;
    }

    public Produto getProduto() {
        return produto;
    }

    public String getTipo() {
        return tipo;
    }

    public int getQuantidade() {
        return quantidade;
    }

    public String getData() {
        return data;
    }

    public Usuario getResponsavel() {
        return responsavel;
    }

    public String getObservacao() {
        return observacao;
    }
}
    
