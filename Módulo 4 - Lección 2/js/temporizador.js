function iniciar() {
                document.getElementById("resultado").textContent = "Procesando...";
                // Luego de 4 segundos, asigna el texto 'Proceso completado' al párrafo de resultado
                setTimeout(function() {
                    document.getElementById("resultado").textContent = "Hola, como estas? Que tengas un excelente día";
                }, 2000);
            }
            