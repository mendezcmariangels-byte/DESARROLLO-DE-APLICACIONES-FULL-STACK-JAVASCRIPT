class UsuariosApp {
      constructor() {
        this.data = [];
        const xhr = new XMLHttpRequest();
        xhr.open("GET", "https://jsonplaceholder.typicode.com/users", false); 
        xhr.send();
        if (xhr.status === 200) {
          this.data = JSON.parse(xhr.responseText);
        } else {
          console.error("Error al cargar datos");
        }
      }

      // Listar nombres de todos los usuarios
      listarNombres() {
        this.data.forEach(u => console.log(u.name));
      }

      // Pedir nombre y mostrar info básica
      infoBasica() {
        const nombre = prompt("Ingrese el nombre y apellido del usuario:");
        const usuario = this.data.find(u => u.name === nombre);
        if (usuario) {
          console.log(`Username: ${usuario.username}, Email: ${usuario.email}`);
        } else {
          console.log("Usuario no encontrado");
        }
      }

      // Pedir nombre y mostrar dirección
      direccionUsuario() {
        const nombre = prompt("Ingrese el nombre y apellido del usuario:");
        const usuario = this.data.find(u => u.name === nombre);
        if (usuario) {
          console.log("Dirección:", usuario.address);
        } else {
          console.log("Usuario no encontrado");
        }
      }

      // Pedir nombre y mostrar info avanzada
      infoAvanzada() {
        const nombre = prompt("Ingrese el nombre y apellido del usuario:");
        const usuario = this.data.find(u => u.name === nombre);
        if (usuario) {
          console.log("Teléfono:", usuario.phone);
          console.log("Sitio web:", usuario.website);
          console.log("Compañía:", usuario.company);
        } else {
          console.log("Usuario no encontrado");
        }
      }

      // Listar compañías con su catchphrase
      listarCompanias() {
        this.data.forEach(u => {
          console.log(`${u.company.name} → "${u.company.catchPhrase}"`);
        });
      }

      // Listar nombres ordenados alfabéticamente
      listarNombresOrdenados() {
        const nombres = this.data.map(u => u.name).sort();
        console.log("Usuarios ordenados:", nombres);
      }
    }

    // Instancia global
    const app = new UsuariosApp();