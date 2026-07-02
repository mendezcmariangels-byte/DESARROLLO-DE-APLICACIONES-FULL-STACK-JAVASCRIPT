// Función para validar número
function validar_numero(callback) {
    let dato = prompt("Ingrese un número:");
    if (!isNaN(dato) && dato !== "") {
        let numero = parseInt(dato);
        callback(true, numero); // éxito
    } else {
        callback(false, null); // error
    }
}

// Función para calcular sumatoria de impares y avisar después de 5 segundos
function calcular_y_avisar_despues(numero, callback) {
    let suma = 0;
    for (let i = 1; i <= numero; i++) {
        if (i % 2 !==0) {
            suma += i;
    }

    setTimeout(function(){
        callback(suma);
    }, 5000);
}
}

// Función para calcular sumatorias sucesivas con dos callbacks (éxito/error)
function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
    let resultado = 0;
    let suma = 0;
    for (let i = 1; i <= numero; i++) {
    suma = suma + i;
    resultado = resultado + suma;
    }
     if (resultado < 1000) {
       callback(numero, resultado);
    } else {
    callback_error(numero, resultado)
    }
}
function intentar() {
    validar_numero(function (esValido, numero) {
        if (esValido) {
            document.getElementById("numero").textContent = numero;
            console.log("Número válido: " + numero);

            // Sumatoria de impares con temporizador
            calcular_y_avisar_despues(numero, function (resultado) {
                document.getElementById("sumaimpar").textContent = resultado;
                console.log("El valor de la sumatoria de impares es " + resultado + ". Este resultado se obtuvo hace 5 segundos.");
            });

            // Sumatorias sucesivas con validación
            calcular_y_avisar_dependiendo(
                numero,
                function (numero, resultado) {
                    document.getElementById("sumatoria").textContent = resultado;
                    console.log("Las sumatorias sucesivas de " + numero + " es " + resultado);
                },
                function (numero, resultado) {
                    document.getElementById("sumatoria").textContent = resultado;
                    console.log("El número sobrepasa el objetivo de la función. Resultado obtenido: " + resultado);
                }
            );
        } else {
            alert("Usted ingresó caracteres incorrectos.");
        }
    });
}

// Función para reiniciar resultados
function reiniciar() {
    document.getElementById("numero").textContent = "";
    document.getElementById("sumaimpar").textContent = "";
    document.getElementById("sumatoria").textContent = "";
    console.clear();
}