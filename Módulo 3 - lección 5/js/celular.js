function verificar() {
    // Obtener el número de teléfono ingresado
    let telefono = document.getElementById("telefono").value;
    
    let contactos = [
        { nombre: "Juan", apellido: "Pérez", telefono: "952689152" },
        { nombre: "María", apellido: "Gómez", telefono: "987654321" },
        { nombre: "Carlos", apellido: "López", telefono: "912345678" },
        { nombre: "Ana", apellido: "Martínez", telefono: "923456789" },
        { nombre: "Luis", apellido: "Rodríguez", telefono: "934567890" }
    ];
      
    if (telefono === "" || isNaN(telefono)) {
        window.alert("Debe ingresar un número válido");
        return;
    }
    // Verificar si el número de teléfono coincide con alguno en la lista de contactos
    let contactoEncontrado = null;
    for (let i = 0; i < contactos.length; i++) {
        if (contactos[i].telefono === telefono) {
            contactoEncontrado = contactos[i];
            break;
        }
    }
    // Mostrar el resultado en la página
    if (contactoEncontrado) {
        document.getElementById("contacto").textContent = `${contactoEncontrado.nombre} ${contactoEncontrado.apellido}`;
    } else {
        document.getElementById("contacto").textContent = "Número no registrado";
    }
}
