// CARREGAR INFORMACOES DO USUARIO

function carregarPerfil() {

    const nome = sessionStorage.getItem("nomeUsuario");

        const email = sessionStorage.getItem("emailUsuario");

            const tipo = sessionStorage.getItem("tipoUsuario");

                if (!nome || !email || !tipo) {

                        window.location.href = "login.html";

                                return;

                                    }

                                        document.getElementById("nomeUsuario").value = nome;

                                            document.getElementById("emailUsuario").value = email;

                                                document.getElementById("tipoUsuario").value = tipo;

                                                }

                                                // ENCERRAR SESSAO

                                                function sair() {

                                                    sessionStorage.clear();

                                                        window.location.href = "login.html";

                                                        }

                                                        const botaoSair = document.querySelector(".sair a");

                                                        botaoSair.addEventListener("click", function (event) {

                                                            event.preventDefault();

                                                                sair();

                                                                });

                                                                // INICIAR PAGINA

                                                                carregarPerfil();