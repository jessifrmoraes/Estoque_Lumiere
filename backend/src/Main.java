import java.io.IOException;

public class Main {

    public static void main(String[] args) throws IOException {

        Gerente gerente = new Gerente(
            "Ana", "ana@email.com", "1234");

        Estoquista estoquista = new Estoquista(
            "Julia", "julia@email.com", "123");

        Usuario[] usuarios = {gerente, estoquista};

        for (int i = 0; i < usuarios.length; i++) {

            usuarios[i].exibirInformacoes();
            usuarios[i].acessarSistema();

            System.out.println();
        }

        Servidor.main(args);
    }
}