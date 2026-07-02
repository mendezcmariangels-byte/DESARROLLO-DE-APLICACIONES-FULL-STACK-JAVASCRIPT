
window.alert("Ingrese 3 números");

let numeros = [];

// Pedir 3 números con validación
for (let i = 1; i <= 3; i++) {
    let num;
    do {
        num = prompt(`Ingrese el número ${i}:`);
        if (num === null || num.trim() === "" || isNaN(num)) {
            alert("Valor inválido. Debe ingresar un número.");
            num = null;
        } else {
            num = parseFloat(num);
        }
    } while (num === null);
    numeros.push(num);
}

// Guardar copia del listado original
let original = numeros.slice();
console.log("Listado original:", original);

// Ordenamiento burbuja con do-while
let cambiado;
do {
    cambiado = false;
    for (let i = 0; i < numeros.length - 1; i++) {
        if (numeros[i] > numeros[i + 1]) {
            let temp = numeros[i];
            numeros[i] = numeros[i + 1];
            numeros[i + 1] = temp;
            cambiado = true;
        }
    }
} while (cambiado);

console.log("Listado ordenado:", numeros);

let menor = numeros[0];
let mayor = numeros[numeros.length - 1];

// Condición especial
if (menor === mayor) {
    console.log("Los tres números ingresados son idénticos.");
    alert("Los tres números ingresados son idénticos: " + numeros.join(", "));
    document.getElementById("original").textContent = original.join(", ");
    document.getElementById("ordenado").textContent = numeros.join(", ");
    document.getElementById("menor").textContent = "Todos iguales";
    document.getElementById("mayor").textContent = "Todos iguales";
    
} else {
    console.log("Menor valor:", menor);
    console.log("Mayor valor:", mayor);

    // Mostrar en HTML
    document.getElementById("original").textContent = original.join(", ");
    document.getElementById("ordenado").textContent = numeros.join(", ");
    document.getElementById("menor").textContent = menor;
    document.getElementById("mayor").textContent = mayor;
}