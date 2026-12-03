import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Produto } from '../models/produto';
import { Movimentacao } from '../models/movimentacao';
import { ProdutosService } from '../services/produtos.service';
import { MovimentacaoService } from '../services/movimentacao.service';
import { MenuLateralComponent } from '../menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-movimentacao',
  standalone: true,
  imports: [CommonModule, FormsModule, MenuLateralComponent],
  templateUrl: './movimentacao.component.html',
  styleUrls: ['./movimentacao.component.css']
})
export class MovimentacaoComponent implements OnInit {

  tipoUsuario = sessionStorage.getItem('tipoUsuario');

  listaProdutos: Produto[] = [];
  listaMovimentacoes: Movimentacao[] = [];
  listaFiltrada: Movimentacao[] = [];

  produto = '';
  tipo = 'Entrada';
  quantidade = 1;

  pesquisa = '';
  filtroTipo = 'Todos';
  mensagem = '';

  constructor(
    private produtosService: ProdutosService,
    private movimentacaoService: MovimentacaoService,
    private router: Router
  ) {}

  ngOnInit() {

    if (!sessionStorage.getItem('nomeUsuario')) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.tipoUsuario === 'estoquista' || this.tipoUsuario === 'gerente') {
      this.listarProdutos();
    }

    this.listarMovimentacoes();
  }

  listarProdutos() {
    this.produtosService.listar().subscribe({
      next: (dados) => {
        this.listaProdutos = dados;
      },
      error: () => {
        this.mensagem = 'Erro ao carregar os produtos.';
      }
    });
  }

  listarMovimentacoes() {
    this.movimentacaoService.listar().subscribe({
      next: (dados) => {
        this.listaMovimentacoes = dados;
        this.pesquisar();
      },
      error: () => {
        this.mensagem = 'Erro ao carregar as movimentações.';
      }
    });
  }

  registrar() {

    if (this.tipoUsuario !== 'estoquista' && this.tipoUsuario !== 'gerente') {
      return;
    }

    if (this.produto == '') {
      this.mensagem = 'Selecione um produto.';
      return;
    }

    if (!Number.isInteger(this.quantidade) || this.quantidade <= 0) {
      this.mensagem = 'Informe uma quantidade inteira maior que zero.';
      return;
    }

    this.movimentacaoService.registrar(
      this.produto,
      this.tipo,
      this.quantidade
    ).subscribe({
      next: () => {
        this.mensagem = 'Movimentação registrada com sucesso!';
        this.limpar();
        this.listarProdutos();
        this.listarMovimentacoes();
      },
      error: () => {
        this.mensagem = 'Não foi possível registrar. Verifique o estoque disponível.';
      }
    });
  }

  pesquisar() {

    this.listaFiltrada = [];

    for (let item of this.listaMovimentacoes) {

      if (item.produto.toLowerCase().includes(
        this.pesquisa.toLowerCase()
      )) {

        if (this.filtroTipo == 'Todos' ||
            item.tipo == this.filtroTipo) {

          this.listaFiltrada.push(item);
        }
      }
    }
  }

  limpar() {
    this.produto = '';
    this.tipo = 'Entrada';
    this.quantidade = 1;
  }
}