/* ===== HERANÇA (igual às classes Java) ===== */
class Usuario {
  constructor(nome, login, senha) {
    this.nome = nome;
    this.login = login;
    this._senha = senha;
  }
  getNome()  { return this.nome; }
  getLogin() { return this.login; }
  autenticar(senhaDigitada) { return this._senha === senhaDigitada; }
  acessarSistema() { return "Sistema acessado por " + this.nome; }
}

class Gerente extends Usuario {
  acessarSistema() { return "[Gerente] " + super.acessarSistema(); }
}

class Estoquista extends Usuario {
  acessarSistema() { return "[Estoquista] " + super.acessarSistema(); }
}

/* Mesmos usuários do Main.java */
const usuarios = [
  new Gerente("Ana", "ana@email.com", "1234"),
  new Estoquista("Julia", "julia@email.com", "123")
];

/* ===== Login ===== */
const form   = document.getElementById("form-login");
const msg    = document.getElementById("msg");
const campos = form.querySelectorAll("input");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  campos.forEach(function (c) { c.removeAttribute("aria-invalid"); });

  const login = form.login.value.trim();
  const senha = form.senha.value;

  if (!login || !senha) {
    campos.forEach(function (c) { if (!c.value.trim()) c.setAttribute("aria-invalid", "true"); });
    msg.className = "msg erro";
    msg.textContent = "Preencha login e senha.";
    return;
  }

  const usuario = usuarios.find(function (u) { return u.getLogin() === login; });

  if (usuario && usuario.autenticar(senha)) {
    msg.className = "msg ok";
    msg.innerHTML = "<strong>Bem-vinda, " + usuario.getNome() + "!</strong>" + usuario.acessarSistema();
  } else {
    campos.forEach(function (c) { c.setAttribute("aria-invalid", "true"); });
    msg.className = "msg erro";
    msg.textContent = "Login ou senha incorretos.";
  }
});