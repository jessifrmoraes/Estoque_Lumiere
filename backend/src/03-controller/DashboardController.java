import java.util.ArrayList;

public class DashboardController {

    private DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    // Total de produtos cadastrados
    public int totalProdutos() {
        return dashboardService.totalProdutos();
    }

    // Total de unidades em estoque
    public int totalUnidades() {
        return dashboardService.totalUnidades();
    }

    // Total de entradas
    public int totalEntradas() {
        return dashboardService.totalEntradas();
    }

    // Total de saidas
    public int totalSaidas() {
        return dashboardService.totalSaidas();
    }

    // Total de produtos abaixo do estoque minimo
    public int totalEstoqueBaixo() {
        return dashboardService.totalEstoqueBaixo();
    }

    // Listar produtos abaixo do estoque minimo
    public ArrayList<Produto> listarEstoqueBaixo() {
        return dashboardService.listarEstoqueBaixo();
    }
}
