class Pelicula {
    #nombre;
    #precio;

    constructor(nombre, precio) {
        this.#nombre = nombre;
        this.#precio = precio;
    }

    getNombre() {
        return this.#nombre;
    }

    getPrecio() {
        return this.#precio;
    }
    
}

class EntradaCine extends Pelicula {
    #vendida;

    constructor(nombre, precio) {
        super(nombre, precio);
        this.#vendida = false;
    }

    #estaDisponible() {
        return !this.#vendida;
    }

    comprar(funcion) {
        let resultado = document.getElementById("resultado");

        if (this.#estaDisponible()) {
            this.#vendida = true;
            resultado.textContent = `Entrada para "${this.getNombre()}" a las ${funcion} comprada por $${this.getPrecio()}.`;
            
            document.querySelector("button").disabled = true; // deshabilita el botón
        } else {
            window.alert = "⚠️ Esta entrada no está disponible.";
           
        }
    }
}

// Diccionario de películas con precios
const peliculasDisponibles = {
    "1": new EntradaCine("Toy Story 5", 5000),
    "2": new EntradaCine("El diablo viste a la moda 2", 6000),
    "3": new EntradaCine("The Amazing Digital Circus: El último acto", 7000)
};

function comprarEntrada() {
    let peliculaSeleccionada = document.getElementById("pelicula").value;
    let funcionSeleccionada = document.getElementById("funcion").value;
    let resultado = document.getElementById("resultado");

    if (peliculaSeleccionada === "0" || funcionSeleccionada === "0") {
        resultado.textContent = "⚠️ Debes seleccionar una película y una función.";
        resultado.className = "alert alert-warning";
        return;
    }

    // Obtener objeto EntradaCine y ejecutar compra
    let entrada = peliculasDisponibles[peliculaSeleccionada];
    entrada.comprar(document.getElementById("funcion").options[funcionSeleccionada].text);
}