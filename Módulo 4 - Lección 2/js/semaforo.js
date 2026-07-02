let estado = 0;
            function apagarTodas() {
                document.getElementById("rojo").classList.remove("activa");
                document.getElementById("amarillo").classList.remove("activa");
                document.getElementById("verde").classList.remove("activa");
            }
            function cambiarSemaforo() {
                apagarTodas();
                if (estado === 0) {
                    document.getElementById("rojo").classList.add("activa");
                }
                else if (estado === 1) {
                    document.getElementById("amarillo").classList.add("activa");
                }
                else {
                    document.getElementById("verde").classList.add("activa");
                }
                estado++;
                if (estado > 2) {
                    estado = 0;
                }
            }
            cambiarSemaforo();
            setInterval(cambiarSemaforo, 5000);