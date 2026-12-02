package service;

import java.time.LocalDate;

import model.Movimentacao;
import model.Produto;
import model.Usuario;

public class EstoqueService {
    private Movimentacao[] movimentacoes;
    private int total;

    public EstoqueService(int capacidade) {
        this.movimentacoes = new Movimentacao[capacidade];
        this.total = 0;
    }

    public boolean registarEntrada(Produto produto, int quantidade, Usuario responsavel) {
        if (quantidade <= 0) {
            System.out.println("Quantidade inválida.");
            return false;
        }
        if (total >= movimentacoes.length) {
            System.out.println("Histórico de movimentações cheio.");
            return false;
        }
        if (produto.getQuantidade() + quantidade > produto.getEstoqueMaximo()) {
            System.out.println("Entrada recusada: passa do estoque máximo de " + produto.getNome());
            return false;
        }
        produto.setQuantidade(produto.getQuantidade() + quantidade);
        guardar("ENTRADA", produto, quantidade, responsavel);
        return true;
    }

    public boolean registarSaida(Produto produto, int quantidade, Usuario responsavel) {
        if (quantidade <= 0) {
            System.out.println("Quantidade inválida.");
            return false;
        }
        if (total >= movimentacoes.length) {
            System.out.println("Histórico de movimentações cheio.");
            return false;
        }
        if (quantidade > produto.getQuantidade()) {
            System.out.println("Saída recusada: estoque insuficiente de " + produto.getNome());
            return false;
        }
        produto.setQuantidade(produto.getQuantidade() - quantidade);
        guardar("SAIDA", produto, quantidade, responsavel);
        return true;
    }

    private void guardar(String tipo, Produto produto, int quantidade, Usuario responsavel) {
        String data = LocalDate.now().toString();
        movimentacoes[total++] = new Movimentacao(tipo, produto, quantidade, data, responsavel);
    }

    public void exibirRelatorio() {
        System.out.println("=== MOVIMENTAÇÕES ===");
        for (int i = 0; i < total; i++) {
            movimentacoes[i].exibirLinhaRelatorio();
        }
    }
}