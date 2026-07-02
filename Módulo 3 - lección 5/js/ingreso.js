function ingresar() {
    // Capturar valores en el momento del clic
    let usuario = document.getElementById("usuario").value;
    let contrasena = document.getElementById("contrasena").value;

    if (usuario === "admin" && contrasena === "123456") {
        window.alert("Ingreso exitoso."); 
    } else {
        window.alert("Usuario o contraseña incorrectos.");
    }
}

function limpiar() {
    document.getElementById("usuario").value = "";
    document.getElementById("contrasena").value = "";
}