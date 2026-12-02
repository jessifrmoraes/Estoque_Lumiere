package model;

import service.EstoqueService;

public class Estoquista extends Usuario {

    public Estoquista(String nome, String login, String senha) {
        super(nome, login, senha);
    }

    @Override
    public void exibirInformacoes() {
        System.out.println("----ESTOQUISTA----");
        super.exibirInformacoes();
    }

    @Override
    public void acessarSistema() {
        System.out.println("[Estoquista]");
        super.acessarSistema();
    }

    // Sem @Override: Usuario não tem este método
    public boolean registarEntrada(Produto produto, int quantidade, EstoqueService estoque) {
        return estoque.registarEntrada(produto, quantidade, this);
    }

    public boolean registarSaida(Produto produto, int quantidade, EstoqueService estoque) {
        return estoque.registarSaida(produto, quantidade, this);
    }
}