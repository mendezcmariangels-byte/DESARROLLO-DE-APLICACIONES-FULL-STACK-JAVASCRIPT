function comprar() {
    return new Promise(function(resolve) { 
        setTimeout(function() {
            document.getElementById("respuesta").innerText = "Entrada emitida exitosamente";
            // Resolver la promesa con un mensaje
            resolve("Entrada emitida exitosamente");
        }, 3000);
    });
}

async function inicio() {
  alert("Conectando con la tickera...");
    console.log("Conectando con la tickera");
    
    let resultado = await comprar(); // esperar la promesa
    console.log(resultado); // mostrar el resultado en consola
}

function reiniciar() {
    document.getElementById("respuesta").innerText = "";
}