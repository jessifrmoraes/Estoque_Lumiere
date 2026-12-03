import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root'
})
export class ProdutosService {

  private url = '/api/produtos';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Produto[]>(this.url);
  }

  adicionar(produto: Produto) {
    const dados = new HttpParams()
      .set('nome', produto.nome)
      .set('quantidade', produto.quantidade)
      .set('estoqueMinimo', produto.estoqueMinimo)
      .set('estoqueMaximo', produto.estoqueMaximo);

    return this.http.post(this.url, dados);
  }

  alterar(nomeOriginal: string, produto: Produto) {
    const dados = new HttpParams()
      .set('nomeOriginal', nomeOriginal)
      .set('nome', produto.nome)
      .set('quantidade', produto.quantidade)
      .set('estoqueMinimo', produto.estoqueMinimo)
      .set('estoqueMaximo', produto.estoqueMaximo);

    return this.http.put(this.url, dados);
  }

  excluir(nome: string) {
    const dados = new HttpParams()
      .set('nome', nome);

    return this.http.delete(this.url, {
      body: dados
    });
  }
}