import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpExchange;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

public class Servidor {

    private static ProdutosService produtosService =
        new ProdutosService();

    private static EstoqueService estoqueService =
        new EstoqueService();

    private static DashboardService dashboardService =
        new DashboardService(produtosService, estoqueService);

    private static RelatorioService relatorioService =
        new RelatorioService(produtosService);

    private static ProdutosController produtosController =
        new ProdutosController(produtosService);

    private static MovimentacaoController movimentacaoController =
        new MovimentacaoController(estoqueService, produtosService);

    private static DashboardController dashboardController =
        new DashboardController(dashboardService);

    private static Gerente gerente =
        new Gerente("Ana", "ana@email.com", "1234");

    private static Estoquista estoquista =
        new Estoquista("Julia", "julia@email.com", "123");

    private static Usuario[] usuarios = {
        gerente, estoquista
    };

    public static void main(String[] args) throws IOException {

        HttpServer servidor = HttpServer.create(
            new InetSocketAddress(8080), 0);

        servidor.createContext("/api/login", Servidor::login);
        servidor.createContext("/api/produtos", Servidor::produtos);
        servidor.createContext("/api/movimentacoes", Servidor::movimentacoes);
        servidor.createContext("/api/dashboard", Servidor::dashboard);
        servidor.createContext("/api/relatorios", Servidor::relatorios);
        servidor.createContext("/", Servidor::arquivos);

        servidor.start();

        System.out.println("Lumiere Beauty");
        System.out.println("Servidor iniciado na porta 8080");
    }

    // AUTENTICACAO

    private static void login(HttpExchange exchange)
        throws IOException {

        if (!exchange.getRequestMethod().equals("POST")) {
            mensagem(exchange, 405, "Metodo nao permitido");
            return;
        }

        Map<String, String> dados = receberDados(exchange);

        String login = dados.getOrDefault("login", "");
        String senha = dados.getOrDefault("senha", "");

        for (Usuario usuario : usuarios) {

            if (usuario.getLogin().equalsIgnoreCase(login)
                && usuario.autenticar(senha)) {

                String tipo = "estoquista";

                if (usuario instanceof Gerente) {
                    tipo = "gerente";
                }

                String json =
                    "{\"nome\":\"" + escapar(usuario.getNome()) +
                    "\",\"email\":\"" + escapar(usuario.getLogin()) +
                    "\",\"tipo\":\"" + tipo + "\"}";

                responder(exchange, 200, json);
                return;
            }
        }

        mensagem(exchange, 401, "Login ou senha invalidos");
    }

    // CRUD DE PRODUTOS

    private static void produtos(HttpExchange exchange)
        throws IOException {

        String metodo = exchange.getRequestMethod();

        try {

            if (metodo.equals("GET")) {

                responder(exchange, 200,
                    produtosJson(produtosController.listar()));

            } else if (metodo.equals("POST")) {

                Map<String, String> dados = receberDados(exchange);

                String nome = dados.getOrDefault("nome", "").trim();

                int quantidade = Integer.parseInt(
                    dados.get("quantidade"));

                int minimo = Integer.parseInt(
                    dados.get("estoqueMinimo"));

                int maximo = Integer.parseInt(
                    dados.get("estoqueMaximo"));

                if (!validar(nome, quantidade, minimo, maximo)) {

                    mensagem(exchange, 400, "Dados invalidos");

                } else if (produtosController.buscar(nome) != null) {

                    mensagem(exchange, 409, "Produto ja cadastrado");

                } else {

                    produtosController.cadastrar(
                        nome, quantidade, minimo, maximo);

                    mensagem(exchange, 201, "Produto cadastrado");
                }

            } else if (metodo.equals("PUT")) {

                Map<String, String> dados = receberDados(exchange);

                String nome = dados.getOrDefault("nomeOriginal", "");
                String novoNome = dados.getOrDefault("nome", "").trim();

                int quantidade = Integer.parseInt(
                    dados.get("quantidade"));

                int minimo = Integer.parseInt(
                    dados.get("estoqueMinimo"));

                int maximo = Integer.parseInt(
                    dados.get("estoqueMaximo"));

                if (nome.isBlank()
                    || !validar(novoNome, quantidade, minimo, maximo)) {

                    mensagem(exchange, 400, "Dados invalidos");

                } else if (produtosController.buscar(novoNome) != null
                    && !nome.equalsIgnoreCase(novoNome)) {

                    mensagem(exchange, 409, "Nome ja cadastrado");

                } else {

                    boolean alterado = produtosController.editar(
                        nome, novoNome, quantidade, minimo, maximo);

                    if (alterado) {
                        mensagem(exchange, 200, "Produto atualizado");
                    } else {
                        mensagem(exchange, 404, "Produto nao encontrado");
                    }
                }

            } else if (metodo.equals("DELETE")) {

                Map<String, String> dados = receberDados(exchange);

                String nome = dados.getOrDefault("nome", "");

                if (nome.isBlank()) {

                    mensagem(exchange, 400, "Informe o produto");

                } else if (produtosController.excluir(nome)) {

                    mensagem(exchange, 200, "Produto excluido");

                } else {

                    mensagem(exchange, 404, "Produto nao encontrado");
                }

            } else {

                mensagem(exchange, 405, "Metodo nao permitido");
            }

        } catch (IllegalArgumentException e) {

            mensagem(exchange, 400, "Dados invalidos");
        }
    }

    // MOVIMENTACOES DE ESTOQUE

    private static void movimentacoes(HttpExchange exchange)
        throws IOException {

        String metodo = exchange.getRequestMethod();

        try {

            if (metodo.equals("GET")) {

                StringBuilder json = new StringBuilder("[");

                for (Movimentacao mov : movimentacaoController.listar()) {

                    if (json.length() > 1) {
                        json.append(",");
                    }

                    json.append("{")
                        .append("\"produto\":\"")
                        .append(escapar(mov.getProduto().getNome()))
                        .append("\",")
                        .append("\"tipo\":\"")
                        .append(escapar(mov.getTipo()))
                        .append("\",")
                        .append("\"quantidade\":")
                        .append(mov.getQuantidade())
                        .append(",")
                        .append("\"data\":\"")
                        .append(escapar(mov.getData()))
                        .append("\",")
                        .append("\"responsavel\":\"")
                        .append(escapar(mov.getResponsavel().getNome()))
                        .append("\",")
                        .append("\"observacao\":\"")
                        .append(escapar(mov.getObservacao()))
                        .append("\"}");
                }

                json.append("]");

                responder(exchange, 200, json.toString());

            } else if (metodo.equals("POST")) {

                Map<String, String> dados = receberDados(exchange);

                String produto = dados.getOrDefault("produto", "");
                String tipo = dados.getOrDefault("tipo", "");

                int quantidade = Integer.parseInt(
                    dados.get("quantidade"));

                String emailResponsavel = dados.getOrDefault("responsavel", "");

                Usuario responsavel = null;

                for (Usuario usuario : usuarios) {
                    if (usuario.getLogin().equalsIgnoreCase(emailResponsavel)) {
                        responsavel = usuario;
                    }
                }

                if (responsavel == null) {
                    mensagem(exchange, 400, "Usuario invalido");
                    return;
                }

                boolean resultado = false;

                if (tipo.equalsIgnoreCase("Entrada")) {

                    resultado = movimentacaoController.registrarEntrada(
                        produto, quantidade, responsavel);

                } else if (tipo.equalsIgnoreCase("Saída")) {

                    resultado = movimentacaoController.registrarSaida(
                        produto, quantidade, responsavel);

                } else {

                    mensagem(exchange, 400, "Tipo de movimentacao invalido");
                    return;
                }

                if (resultado) {

                    mensagem(exchange, 201, "Movimentacao registrada");

                } else {

                    mensagem(exchange, 400,
                        "Produto inexistente ou quantidade invalida");
                }

            } else {

                mensagem(exchange, 405, "Metodo nao permitido");
            }

        } catch (IllegalArgumentException e) {

            mensagem(exchange, 400, "Dados invalidos");
        }
    }

    // DASHBOARD

    private static void dashboard(HttpExchange exchange)
        throws IOException {

        if (!exchange.getRequestMethod().equals("GET")) {

            mensagem(exchange, 405, "Metodo nao permitido");
            return;
        }

        String json =
            "{\"totalProdutos\":" +
            dashboardController.totalProdutos() +

            ",\"totalUnidades\":" +
            dashboardController.totalUnidades() +

            ",\"totalEntradas\":" +
            dashboardController.totalEntradas() +

            ",\"totalSaidas\":" +
            dashboardController.totalSaidas() +

            ",\"estoqueBaixo\":" +
            dashboardController.totalEstoqueBaixo() +

            ",\"produtosEstoqueBaixo\":" +
            produtosJson(dashboardController.listarEstoqueBaixo()) +

            "}";

        responder(exchange, 200, json);
    }

    // RELATORIOS

    private static void relatorios(HttpExchange exchange)
        throws IOException {

        if (!exchange.getRequestMethod().equals("GET")) {

            mensagem(exchange, 405, "Metodo nao permitido");
            return;
        }

        String consulta = exchange.getRequestURI().getQuery();

        ArrayList<Produto> lista;

        if ("tipo=baixo".equals(consulta)) {

            lista = relatorioService.relatorioEstoqueBaixo();

        } else if ("tipo=excesso".equals(consulta)) {

            lista = relatorioService.relatorioEstoqueExcesso();

        } else if ("tipo=normal".equals(consulta)) {

            lista = relatorioService.relatorioEstoqueNormal();

        } else {

            lista = relatorioService.relatorioGeral();
        }

        responder(exchange, 200, produtosJson(lista));
    }

    // CONVERTER PRODUTOS PARA JSON

    private static String produtosJson(ArrayList<Produto> produtos) {

        StringBuilder json = new StringBuilder("[");

        for (Produto produto : produtos) {

            if (json.length() > 1) {
                json.append(",");
            }

            json.append("{")
                .append("\"nome\":\"")
                .append(escapar(produto.getNome()))
                .append("\",")
                .append("\"quantidade\":")
                .append(produto.getQuantidade())
                .append(",")
                .append("\"estoqueMinimo\":")
                .append(produto.getEstoqueMinimo())
                .append(",")
                .append("\"estoqueMaximo\":")
                .append(produto.getEstoqueMaximo())
                .append("}");
        }

        json.append("]");

        return json.toString();
    }

    // VALIDAR PRODUTOS

    private static boolean validar(String nome, int quantidade,
                                   int minimo, int maximo) {

        return !nome.isBlank()
            && quantidade >= 0
            && minimo >= 0
            && maximo >= minimo;
    }

    // RECEBER DADOS DO FRONT-END

    private static Map<String, String> receberDados(
        HttpExchange exchange) throws IOException {

        String corpo = new String(
            exchange.getRequestBody().readAllBytes(),
            StandardCharsets.UTF_8);

        Map<String, String> dados = new HashMap<>();

        for (String campo : corpo.split("&")) {

            String[] partes = campo.split("=", 2);

            if (partes.length == 2) {

                dados.put(
                    URLDecoder.decode(partes[0], StandardCharsets.UTF_8),
                    URLDecoder.decode(partes[1], StandardCharsets.UTF_8)
                );
            }
        }

        return dados;
    }

    // TRATAR CARACTERES ESPECIAIS

    private static String escapar(String texto) {

        StringBuilder resultado = new StringBuilder();

        for (char c : texto.toCharArray()) {

            if (c == '"' || c == '\\') {

                resultado.append('\\').append(c);

            } else if (c < 32) {

                resultado.append(String.format("\\u%04x", (int) c));

            } else {

                resultado.append(c);
            }
        }

        return resultado.toString();
    }

    // ENVIAR MENSAGENS

    private static void mensagem(HttpExchange exchange,
                                 int status, String texto)
        throws IOException {

        responder(exchange, status,
            "{\"mensagem\":\"" + escapar(texto) + "\"}");
    }

    // ENVIAR RESPOSTAS HTTP

    private static void responder(HttpExchange exchange,
                                  int status, String resposta)
        throws IOException {

        byte[] bytes = resposta.getBytes(StandardCharsets.UTF_8);

        exchange.getResponseHeaders().set(
            "Content-Type", "application/json; charset=UTF-8");

        exchange.sendResponseHeaders(status, bytes.length);

        exchange.getResponseBody().write(bytes);

        exchange.close();
    }

    // DISPONIBILIZAR ARQUIVOS DO FRONT-END

    private static void arquivos(HttpExchange exchange)
        throws IOException {

        String caminho = exchange.getRequestURI().getPath();

        if (caminho.equals("/")) {
            caminho = "/login.html";
        }

        Path pasta = Path.of("frontend")
            .toAbsolutePath().normalize();

        Path arquivo = pasta.resolve(caminho.substring(1))
            .normalize();

        if (!arquivo.startsWith(pasta)
            || !Files.isRegularFile(arquivo)) {

            mensagem(exchange, 404, "Arquivo nao encontrado");
            return;
        }

        String tipo = "application/octet-stream";

        if (caminho.endsWith(".html")) {
            tipo = "text/html; charset=UTF-8";
        } else if (caminho.endsWith(".css")) {
            tipo = "text/css; charset=UTF-8";
        } else if (caminho.endsWith(".js")) {
            tipo = "application/javascript; charset=UTF-8";
        } else if (caminho.endsWith(".png")) {
            tipo = "image/png";
        } else if (caminho.endsWith(".jpg")) {
            tipo = "image/jpeg";
        } else if (caminho.endsWith(".svg")) {
            tipo = "image/svg+xml";
        } else if (caminho.endsWith(".gif")) {
            tipo = "image/gif";
        }

        byte[] bytes = Files.readAllBytes(arquivo);

        exchange.getResponseHeaders().set("Content-Type", tipo);

        exchange.sendResponseHeaders(200, bytes.length);

        exchange.getResponseBody().write(bytes);

        exchange.close();
    }
}