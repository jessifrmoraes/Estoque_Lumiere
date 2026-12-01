const formulario = document.getElementById("formLogin");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

        const login = document.getElementById("login").value.trim();
            const senha = document.getElementById("senha").value;

                if (login === "" || senha === "") {

                        mensagem.textContent = "Preencha todos os campos.";
                                mensagem.style.color = "#6B3F46";

                                        return;
                                            }

                                                const dados = new URLSearchParams();

                                                    dados.append("login", login);
                                                        dados.append("senha", senha);

                                                            try {

                                                                    const resposta = await fetch("/api/login", {

                                                                                method: "POST",

                                                                                            body: dados

                                                                                                    });

                                                                                                            const usuario = await resposta.json();

                                                                                                                    if (resposta.ok) {

                                                                                                                                sessionStorage.setItem("nomeUsuario", usuario.nome);
                                                                                                                                            sessionStorage.setItem("emailUsuario", usuario.email);
                                                                                                                                                        sessionStorage.setItem("tipoUsuario", usuario.tipo);

                                                                                                                                                                    window.location.href = "index.html";

                                                                                                                                                                            } else {

                                                                                                                                                                                        mensagem.textContent = "Login ou senha incorretos.";
                                                                                                                                                                                                    mensagem.style.color = "#6B3F46";

                                                                                                                                                                                                            }

                                                                                                                                                                                                                } catch (erro) {

                                                                                                                                                                                                                        mensagem.textContent = "Não foi possível conectar ao servidor.";
                                                                                                                                                                                                                                mensagem.style.color = "#6B3F46";

                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    });