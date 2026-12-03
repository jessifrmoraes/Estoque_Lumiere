import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Produto } from '../models/produto';
import { RelatoriosService } from '../services/relatorios.service';
import { MenuLateralComponent } from '../menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-relatorios',
  standalone: true,
  imports: [CommonModule, FormsModule, MenuLateralComponent],
  templateUrl: './relatorios.component.html',
  styleUrls: ['./relatorios.component.css']
})
export class RelatoriosComponent implements OnInit {

  tipoUsuario = sessionStorage.getItem('tipoUsuario');

  listaProdutos: Produto[] = [];

  tipoRelatorio = 'geral';

  totalProdutos = 0;
  totalUnidades = 0;
  abaixoMinimo = 0;
  acimaMaximo = 0;

  mensagem = '';

  constructor(
    private relatoriosService: RelatoriosService,
    private router: Router
  ) {}

  ngOnInit() {

    if (!sessionStorage.getItem('nomeUsuario')) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.tipoUsuario !== 'gerente') {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.carregarIndicadores();
    this.gerarRelatorio();
  }

  carregarIndicadores() {

    if (this.tipoUsuario !== 'gerente') {
      return;
    }

    this.relatoriosService.listar('geral').subscribe({
      next: (dados) => {

        this.totalProdutos = dados.length;
        this.totalUnidades = 0;
        this.abaixoMinimo = 0;
        this.acimaMaximo = 0;

        for (let produto of dados) {

          this.totalUnidades += produto.quantidade;

          if (produto.quantidade < produto.estoqueMinimo) {
            this.abaixoMinimo++;
          }

          if (produto.quantidade > produto.estoqueMaximo) {
            this.acimaMaximo++;
          }
        }
      },
      error: () => {
        this.mensagem = 'Erro ao carregar os indicadores.';
      }
    });
  }

  gerarRelatorio() {

    if (this.tipoUsuario !== 'gerente') {
      return;
    }

    this.relatoriosService.listar(this.tipoRelatorio).subscribe({
      next: (dados) => {
        this.listaProdutos = dados;
        this.mensagem = '';
      },
      error: () => {
        this.mensagem = 'Não foi possível gerar o relatório.';
      }
    });
  }

  verificarStatus(produto: Produto): string {

    if (produto.quantidade < produto.estoqueMinimo) {
      return 'Estoque baixo';
    } else if (produto.quantidade > produto.estoqueMaximo) {
      return 'Estoque em excesso';
    } else {
      return 'Estoque normal';
    }
  }
}