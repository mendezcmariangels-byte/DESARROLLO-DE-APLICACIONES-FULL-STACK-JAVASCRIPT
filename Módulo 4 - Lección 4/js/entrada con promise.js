function comprar() {
    // Mostrar alerta correctamente
    alert("Procesando pago...");
    
   let promise = new Promise(function(resolve, reject) { 
                    setTimeout(function() {
                        let numero = Math.random();
                        console.log("Número generado: ", numero );
                        if (numero>= 0.5) {
                            resolve("Entrada comprada exitosamente");
                        } else {
                            reject("Error en el pago");
                        }
                    }, 3000);
                });
                promise.then(function(mensaje) {
                     document.getElementById("respuesta").innerText = "Entrada comprada exitosamente";
                })
                .catch(function(error){ 
                    document.getElementById("respuesta").innerText = "Error en el pago";
                }); 
                
            }

function reiniciar() {
    document.getElementById("respuesta").innerText = "";
}