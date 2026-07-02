// Pedir cantidad de palabras
let cantidad = parseInt(prompt("Ingrese la cantidad de palabras"));
let palabras = [];
let frase = "";

// Validar que cantidad sea un número válido
if (!isNaN(cantidad) && cantidad > 0) {
    for (let i = 0; i < cantidad; i++) {
        palabras[i] = prompt(`Ingrese la palabra ${i + 1}`);
    }

    // Unir palabras en una frase
    frase = palabras.join(" ");

    // Mostrar en consola
    console.log("Palabras:", palabras);
    console.log("Frase formada:", frase);
    console.log(`Hay ${contarVocales(frase)} vocales`);

    // Mostrar en la página HTML
    document.getElementById("palabras").textContent = palabras.join(", ");
    document.getElementById("oracion").textContent = frase;
    document.getElementById("vocales").textContent = contarVocales(frase);
    
    // Mostrrar en una alerta
    window.alert(`Hay ${contarVocales(frase)} vocales en la frase.`);   

} else {
    console.log("Cantidad inválida. Debe ingresar un número mayor a 0.");
    alert("Cantidad inválida. Debe ingresar un número mayor a 0.");
}

// Función para contar vocales
function contarVocales(frase) {
    let contar = 0;
    let vocales = ['a', 'e', 'i', 'o', 'u', 'á', 'é', 'í', 'ó', 'ú', 'ü',];
    frase = frase.toLowerCase();

    for (let letra of frase) {
        if (vocales.includes(letra)) {
            contar++;
        }
    }
    return contar;
}