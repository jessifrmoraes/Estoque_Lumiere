import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../services/usuario.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  senha = '';
  mensagem = '';

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  entrar() {

    if (this.email == '' || this.senha == '') {
      this.mensagem = 'Preencha todos os campos.';
      return;
    }

    this.usuarioService.login(this.email, this.senha).subscribe({
      next: (usuario) => {

        sessionStorage.setItem('nomeUsuario', usuario.nome);
        sessionStorage.setItem('emailUsuario', usuario.email);
        sessionStorage.setItem('tipoUsuario', usuario.tipo);

        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.mensagem = 'Não foi possível entrar. Verifique seus dados.';
      }
    });
  }
}