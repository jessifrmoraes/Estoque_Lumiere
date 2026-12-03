import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu-lateral',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './menu-lateral.component.html',
  styleUrls: ['./menu-lateral.component.css']
})
export class MenuLateralComponent {

  nomeUsuario = sessionStorage.getItem('nomeUsuario');
  tipoUsuario = sessionStorage.getItem('tipoUsuario');

  constructor(private router: Router) {}

  sair() {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}