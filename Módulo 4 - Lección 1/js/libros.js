class Libro {
                #prestado = false;
                prestar() {
                    if (this.#prestado) {
                        this.mostrarMensaje("El libro ya está prestado.");
                    } else {
                        this.#prestado = true;
                        this.mostrarMensaje("Libro prestado correctamente.");
                    }
                }
                  devolver() {
                    if (!this.#prestado) {
                        this.mostrarMensaje("El libro ya está disponible.");
                    } else {
                        this.#prestado = false;
                        this.mostrarMensaje("Libro devuelto correctamente.");
                    }
                }
                estado() {
                    if (this.#prestado) {
                        this.mostrarMensaje("Estado: Prestado");
                    } else {
                        this.mostrarMensaje("Estado: Disponible");
                    }
                }
                mostrarMensaje(texto) {
                    document.getElementById("resultado").textContent = texto;
                }
            }
            const libro = new Libro();