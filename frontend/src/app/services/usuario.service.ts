import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private url = '/api/login';

  constructor(private http: HttpClient) {}

  login(email: string, senha: string) {
    const dados = new HttpParams()
      .set('login', email)
      .set('senha', senha);

    return this.http.post<Usuario>(this.url, dados);
  }
}