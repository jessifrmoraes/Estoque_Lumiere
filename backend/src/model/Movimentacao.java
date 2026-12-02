package model;

public class Movimentacao {
    private String tipo; // "ENTRADA" ou "SAIDA"
    private Produto produto;
    private int quantidade;
    private String data;
    private Usuario responsavel;

    public Movimentacao(String tipo, Produto produto, int quantidade, String data, Usuario responsavel) {
        this.tipo = tipo;
        this.produto = produto;
        this.quantidade = quantidade;
        this.data = data;
        this.responsavel = responsavel;
    }

    public String getTipo() {
        return tipo;
    }

    public Produto getProduto() {
        return produto;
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

    public void exibirLinhaRelatorio() {
        System.out.println(data + " | " + tipo + " | " + produto.getNome()
                + " | Qtd: " + quantidade + " | Resp: " + responsavel.getNome());
    }
}