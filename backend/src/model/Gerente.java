
package model;

import service.ProdutosService;

public class Gerente extends Usuario {

    public Gerente(String nome, String login, String senha) {
        super(nome, login, senha);
    }

    @Override
    public void exibirInformacoes() {
        System.out.println("----GERENTE----");
        super.exibirInformacoes();
    }

    @Override
    public void acessarSistema() {
        System.out.println("[Gerente]");
        super.acessarSistema();
    }

    // Comportamento exclusivo do gerente
    public boolean cadastrarProduto(Produto produto, ProdutosService produtosService) {

        if (produto != null) {
            produtosService.cadastrarProduto(produto);
            return true;
        }

        return false;
    }
}
