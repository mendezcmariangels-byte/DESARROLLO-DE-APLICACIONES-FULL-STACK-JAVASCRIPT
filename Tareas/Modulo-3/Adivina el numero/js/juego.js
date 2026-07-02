let intento = 0;
let aleatorio = Math.floor(Math.random() * 10) + 1;
let usados = []; 
const maxIntentos = 3;

function intentar() {
    if (intento >= maxIntentos) {
                window.alert("Has agotado tus intentos. Reinicia el juego"); return;}

    let numero = Number(document.getElementById("numero").value);
    let mensaje = "";

    // Validar entrada
    if (isNaN(numero) || numero < 1 || numero > 10) {
        mensaje = "Número no válido. Ingresa un número entre 1 y 10.";
    } else if (usados.includes(numero)) {
        mensaje = "Número ya usado. Intenta con otro.";
    } else {
        intento++;
        usados.push(numero);
        document.getElementById("usados").textContent = usados.join(", ");

        // Comparar con número secreto
                    
            if (numero === aleatorio) {
            mensaje = " ¡Felicidades! Has adivinado el número en " + intento + " intentos.";
        } else 
            if (intento === maxIntentos) {
                mensaje = "Perdistes. El número era: " + aleatorio;
                } else { 
                mensaje = " No es el número, sigue intentando. Intento " + intento;
                         
            }
        }
        // Mostrar resultado
        document.getElementById("resultado").textContent = mensaje;
    }

        function reiniciar() {
        intento = 0;
        aleatorio = Math.floor(Math.random() * 10) + 1;
        usados = [];

        // Limpiar pantalla
        document.getElementById("resultado").textContent = "";
        document.getElementById("usados").textContent = "";
        document.getElementById("numero").value = "";

        console.log("Juego reiniciado. Nuevo número secreto generado.");
        window.alert("Juego reiniciado. Nuevo número secreto generado.");
}

