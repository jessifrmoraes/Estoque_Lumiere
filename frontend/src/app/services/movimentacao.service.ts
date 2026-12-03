import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Movimentacao } from '../models/movimentacao';

@Injectable({
  providedIn: 'root'
})
export class MovimentacaoService {

  private url = '/api/movimentacoes';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Movimentacao[]>(this.url);
  }

  registrar(produto: string, tipo: string, quantidade: number) {

    const email = sessionStorage.getItem('emailUsuario') || '';

    const dados = new HttpParams()
      .set('produto', produto)
      .set('tipo', tipo)
      .set('quantidade', quantidade)
      .set('responsavel', email);

    return this.http.post(this.url, dados);
  }
}