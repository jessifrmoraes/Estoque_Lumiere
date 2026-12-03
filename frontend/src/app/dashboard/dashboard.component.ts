import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DashboardService } from '../services/dashboard.service';
import { Produto } from '../models/produto';
import { MenuLateralComponent } from '../menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MenuLateralComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalProdutos = 0;
  totalUnidades = 0;
  totalEntradas = 0;
  totalSaidas = 0;
  estoqueBaixo = 0;

  produtosEstoqueBaixo: Produto[] = [];

  percentualEntradas = 0;
  percentualSaidas = 0;

  mensagem = '';

  constructor(
    private dashboardService: DashboardService,
    private router: Router
  ) {}

  ngOnInit() {

    if (!sessionStorage.getItem('nomeUsuario')) {
      this.router.navigate(['/login']);
      return;
    }

    this.dashboardService.listar().subscribe({
      next: (dados) => {

        this.totalProdutos = dados.totalProdutos;
        this.totalUnidades = dados.totalUnidades;
        this.totalEntradas = dados.totalEntradas;
        this.totalSaidas = dados.totalSaidas;
        this.estoqueBaixo = dados.estoqueBaixo;
        this.produtosEstoqueBaixo = dados.produtosEstoqueBaixo;

        let total = this.totalEntradas + this.totalSaidas;

        if (total > 0) {
          this.percentualEntradas = this.totalEntradas / total * 100;
          this.percentualSaidas = this.totalSaidas / total * 100;
        }
      },
      error: () => {
        this.mensagem = 'Não foi possível carregar os indicadores.';
      }
    });
  }
}