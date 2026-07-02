
            // Variable global: Se declara e inicializa
            let contador = 0;
            function aumentar(){
                // Aumenta en una unidad el valor almacenado
                contador++;
                mostrar();
            }
            function disminuir(){
                // Disminuye en una unidad el valor almacenado
                contador--;
                mostrar();
            }
            function mostrar() {
                document.getElementById("resultado").textContent = contador;
            }
            
      