function mensaje() {
    document.getElementById("respuesta").innerText = "Su compra fue realizada con éxito...";
}

function comprar(callback) {
    // Mostrar alerta correctamente
    alert("Procesando compra...");
    
    setTimeout(function() {
        document.getElementById("respuesta").innerText = "Compra realizada...";
        callback(); // aquí se ejecuta mensaje()
    }, 3000);
}

function reiniciar() {
    document.getElementById("respuesta").innerText = "";
}