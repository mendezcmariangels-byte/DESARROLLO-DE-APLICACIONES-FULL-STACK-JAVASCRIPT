let personajesCache = null;

function obtenerPersonajes() {
  const url = "https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10";
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = "";

  if (personajesCache) {
    console.log("Usando datos en memoria:", personajesCache);
    renderPersonajes(personajesCache);
    return;
  }

  fetch(url)
    .then(resp => resp.json())
    .then(data => {
      console.log("Datos obtenidos de la API:", data);
      personajesCache = data;
      renderPersonajes(data);
    })
    .catch(error => {
      console.error("Error al obtener personajes:", error);
      contenedor.innerHTML = `<div class="alert alert-danger">Error: ${error}</div>`;
    });
}

function renderPersonajes(data) {
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = ""; // limpiar antes de renderizar

  data.forEach(p => {
    console.log(`Personaje: ${p.name}, ID: ${p.id}, Especie: ${p.species}`); 
    contenedor.innerHTML += `
      <div class="col-md-2">
        <div class="card shadow-sm">
          <img src="${p.image}" class="card-img-top" alt="${p.name}">
          <div class="card-body">
            <h3 class="card-title">${p.name}</h3>
            <p class="card-text">
              <strong>ID:</strong> ${p.id}<br>
              <strong>Especie:</strong> ${p.species}
            </p>
          </div>
        </div>
      </div>
    `;
  });
}

function agruparPorEspecie() {
  if (!personajesCache) {
    alert("Primero obtén los personajes");
    return;
  }
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = "<h3>Personajes agrupados por especie</h3>";
  const grupos = {};

  personajesCache.forEach(p => {
    if (!grupos[p.species]) grupos[p.species] = [];
    grupos[p.species].push(p.name);
  });

  console.log("Personajes agrupados por especie:");
  for (let especie in grupos) {
    console.log(`${especie}:`, grupos[especie]);
  }
    for (let especie in grupos) {
    contenedor.innerHTML += `
      <h5>${especie}</h5>
      <ul>
        ${grupos[especie].map(nombre => `<li>${nombre}</li>`).join("")}
      </ul>
    `;
  }
}

function mostrarFicha(id) {
      if (!personajesCache) {
        alert("Primero obtén los personajes");
        return;
      }
      const personaje = personajesCache.find(p => p.id === id);
      console.log("Ficha seleccionada:", personaje);
      const contenedor = document.getElementById("resultado");
      contenedor.innerHTML = `
        <div class="card shadow-lg">
          <img src="${personaje.image}" class="card-img-top" alt="${personaje.name}">
          <div class="card-body">
            <h3 class="card-title">${personaje.name}</h3>
            <p class="card-text">
              <strong>ID:</strong> ${personaje.id}<br>
              <strong>Especie:</strong> ${personaje.species}
            </p>
          </div>
        </div>
      `;
    }