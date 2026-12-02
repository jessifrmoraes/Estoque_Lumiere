
class Usuario {
  constructor(nome, login, senha) {
    this.nome = nome;
    this.login = login;
    this._senha = senha;
  }

  getNome() {
    return this.nome;
  }

  getLogin() {
    return this.login;
  }

  autenticar(senhaDigitada) {
    return this._senha === senhaDigitada;
  }

  acessarSistema() {
    return "Sistema acessado por " + this.nome;
  }
}

class Gerente extends Usuario {
  acessarSistema() {
    return "[Gerente] " + super.acessarSistema();
  }
}

class Estoquista extends Usuario {
  acessarSistema() {
    return "[Estoquista] " + super.acessarSistema();
  }
}

/* Usuários do sistema */
const usuarios = [
  new Gerente("Ana", "ana@email.com", "1234"),
  new Estoquista("Julia", "julia@email.com", "123")
];

/* Login */
const form = document.getElementById("form-login");
const msg = document.getElementById("msg");
const campos = form.querySelectorAll("input");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  campos.forEach(function (c) {
    c.removeAttribute("aria-invalid");
  });

  msg.textContent = "";
  msg.className = "msg";

  const login = form.login.value.trim();
  const senha = form.senha.value;

  // Verificar campos vazios
  if (!login || !senha) {
    campos.forEach(function (c) {
      if (!c.value.trim()) {
        c.setAttribute("aria-invalid", "true");
      }
    });

    msg.textContent = "Preencha todos os campos.";
    msg.classList.add("erro");
    return;
  }

  // Procurar usuário
  let usuarioEncontrado = null;

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].getLogin() === login) {
      usuarioEncontrado = usuarios[i];
      break;
    }
  }

  // Verificar login e senha
  if (
    usuarioEncontrado !== null &&
    usuarioEncontrado.autenticar(senha)
  ) {
    sessionStorage.setItem("nomeUsuario", usuarioEncontrado.getNome());
    sessionStorage.setItem("loginUsuario", usuarioEncontrado.getLogin());

    // Direcionar conforme o perfil
    if (usuarioEncontrado instanceof Estoquista) {
      sessionStorage.setItem("tipoUsuario", "ESTOQUISTA");

      window.location.href = "RegistroEstoquista/RegistroEstoquista.html";

    } else if (usuarioEncontrado instanceof Gerente) {
      sessionStorage.setItem("tipoUsuario", "GERENTE");

      window.location.href = "index.html";
    }

  } else {
    msg.textContent = "Login ou senha incorretos.";
    msg.classList.add("erro");
  }
});
