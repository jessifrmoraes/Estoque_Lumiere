import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root'
})
export class RelatoriosService {

  private url = '/api/relatorios';

  constructor(private http: HttpClient) {}

  listar(tipo: string) {
    return this.http.get<Produto[]>(this.url + '?tipo=' + tipo);
  }
}