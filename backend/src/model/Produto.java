public class Produto {

        private String nome;
            private int quantidade;
                private int EstoqueMinimo;
                    private int EstoqueMaximo;

                        public Produto(String nome, int quantidade, int EstoqueMinimo, int EstoqueMaximo) {
                                this.nome = nome;
                                        this.quantidade = quantidade;
                                                this.EstoqueMinimo = EstoqueMinimo;
                                                        this.EstoqueMaximo = EstoqueMaximo;
                                                            }

                                                                public String getNome() {
                                                                        return nome;
                                                                            }

                                                                                public void setNome(String nome) {
                                                                                        this.nome = nome;
                                                                                            }

                                                                                                public int getQuantidade() {
                                                                                                        return quantidade;
                                                                                                            }

                                                                                                                public void setQuantidade(int quantidade) {
                                                                                                                        this.quantidade = quantidade;
                                                                                                                            }

                                                                                                                                public int getEstoqueMinimo() {
                                                                                                                                        return EstoqueMinimo;
                                                                                                                                            }

                                                                                                                                                public void setEstoqueMinimo(int EstoqueMinimo) {
                                                                                                                                                        this.EstoqueMinimo = EstoqueMinimo;
                                                                                                                                                            }

                                                                                                                                                                public int getEstoqueMaximo() {
                                                                                                                                                                        return EstoqueMaximo;
                                                                                                                                                                            }

                                                                                                                                                                                public void setEstoqueMaximo(int EstoqueMaximo) {
                                                                                                                                                                                        this.EstoqueMaximo = EstoqueMaximo;
                                                                                                                                                                                            }
                                                                                                                                                                                            }
