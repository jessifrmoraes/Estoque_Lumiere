import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Produto } from '../models/produto';
import { ProdutosService } from '../services/produtos.service';
import { MenuLateralComponent } from '../menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, FormsModule, MenuLateralComponent],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.css']
})
export class ProdutosComponent implements OnInit {

  tipoUsuario = sessionStorage.getItem('tipoUsuario');

  listaProdutos: Produto[] = [];
  listaFiltrada: Produto[] = [];

  produto: Produto = {
    nome: '',
    quantidade: 0,
    estoqueMinimo: 0,
    estoqueMaximo: 0
  };

  nomeOriginal = '';
  editando = false;
  pesquisa = '';
  mensagem = '';

  constructor(
    private produtosService: ProdutosService,
    private router: Router
  ) {}

  ngOnInit() {

    if (!sessionStorage.getItem('nomeUsuario')) {
      this.router.navigate(['/login']);
      return;
    }

    this.listar();
  }

  listar() {
    this.produtosService.listar().subscribe({
      next: (dados) => {
        this.listaProdutos = dados;
        this.pesquisar();
      },
      error: () => {
        this.mensagem = 'Erro ao carregar os produtos.';
      }
    });
  }

  salvar() {

    if (this.tipoUsuario !== 'gerente') {
      return;
    }

    if (this.produto.nome.trim() == '') {
      this.mensagem = 'Informe o nome do produto.';
      return;
    }

    if (!Number.isInteger(this.produto.quantidade) ||
        !Number.isInteger(this.produto.estoqueMinimo) ||
        !Number.isInteger(this.produto.estoqueMaximo) ||
        this.produto.quantidade < 0 ||
        this.produto.estoqueMinimo < 0 ||
        this.produto.estoqueMaximo < this.produto.estoqueMinimo) {

      this.mensagem = 'Verifique as quantidades informadas.';
      return;
    }

    if (this.editando) {
      this.alterar();
    } else {
      this.adicionar();
    }
  }

  adicionar() {

    if (this.tipoUsuario !== 'gerente') {
      return;
    }

    this.produtosService.adicionar(this.produto).subscribe({
      next: () => {
        this.mensagem = 'Produto cadastrado com sucesso!';
        this.limpar();
        this.listar();
      },
      error: () => {
        this.mensagem = 'Não foi possível cadastrar o produto.';
      }
    });
  }

  editar(produto: Produto) {

    if (this.tipoUsuario !== 'gerente') {
      return;
    }

    this.nomeOriginal = produto.nome;

    this.produto = {
      nome: produto.nome,
      quantidade: produto.quantidade,
      estoqueMinimo: produto.estoqueMinimo,
      estoqueMaximo: produto.estoqueMaximo
    };

    this.editando = true;
    this.mensagem = '';
  }

  alterar() {

    if (this.tipoUsuario !== 'gerente') {
      return;
    }

    this.produtosService.alterar(
      this.nomeOriginal,
      this.produto
    ).subscribe({
      next: () => {
        this.mensagem = 'Produto atualizado com sucesso!';
        this.limpar();
        this.listar();
      },
      error: () => {
        this.mensagem = 'Não foi possível alterar o produto.';
      }
    });
  }

  excluir(nome: string) {

    if (this.tipoUsuario !== 'gerente') {
      return;
    }

    if (confirm('Deseja excluir este produto?')) {

      this.produtosService.excluir(nome).subscribe({
        next: () => {
          this.mensagem = 'Produto excluído com sucesso!';
          this.limpar();
          this.listar();
        },
        error: () => {
          this.mensagem = 'Não foi possível excluir o produto.';
        }
      });
    }
  }

  pesquisar() {

    this.listaFiltrada = [];

    for (let produto of this.listaProdutos) {

      if (produto.nome.toLowerCase().includes(
        this.pesquisa.toLowerCase()
      )) {
        this.listaFiltrada.push(produto);
      }
    }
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

  limpar() {

    this.produto = {
      nome: '',
      quantidade: 0,
      estoqueMinimo: 0,
      estoqueMaximo: 0
    };

    this.nomeOriginal = '';
    this.editando = false;
  }
}