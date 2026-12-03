import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuLateralComponent } from '../menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-configuracoes',
  standalone: true,
  imports: [MenuLateralComponent],
  templateUrl: './configuracoes.component.html',
  styleUrls: ['./configuracoes.component.css']
})
export class ConfiguracoesComponent implements OnInit {

  nome = '';
  email = '';
  tipo = '';

  constructor(private router: Router) {}

  ngOnInit() {

    if (!sessionStorage.getItem('nomeUsuario')) {
      this.router.navigate(['/login']);
      return;
    }

    this.nome = sessionStorage.getItem('nomeUsuario') || '';
    this.email = sessionStorage.getItem('emailUsuario') || '';
    this.tipo = sessionStorage.getItem('tipoUsuario') || '';

    if (this.tipo == 'gerente') {
      this.tipo = 'Gerente';
    } else if (this.tipo == 'estoquista') {
      this.tipo = 'Estoquista';
    }
  }
}