package model;

public class Usuario {
    protected String nome;
    protected String login;
    protected String senha;

    public Usuario(String nome, String login, String senha) {
        this.nome = nome;
        this.login = login;
        this.senha = senha;
    }

    public String getNome() {
        return nome;
    }

    public String getLogin() {
        return login;
    }

    public boolean autenticar(String senhaDigitada) {
        return senha.equals(senhaDigitada);
    }

    public void exibirInformacoes() {
        System.out.println("Nome: " + nome);
        System.out.println("Login: " + login);
    }

    public void acessarSistema() {
        System.out.println("Sistema acessado por " + nome);
    }
}

