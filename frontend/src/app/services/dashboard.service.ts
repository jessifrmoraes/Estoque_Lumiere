import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Produto } from '../models/produto';

interface Dashboard {
  totalProdutos: number;
  totalUnidades: number;
  totalEntradas: number;
  totalSaidas: number;
  estoqueBaixo: number;
  produtosEstoqueBaixo: Produto[];
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private url = '/api/dashboard';

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Dashboard>(this.url);
  }
}