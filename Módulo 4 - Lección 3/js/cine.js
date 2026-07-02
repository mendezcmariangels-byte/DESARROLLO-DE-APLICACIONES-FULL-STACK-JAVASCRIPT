function contarPeliculas() {
      let peliculas = document.querySelectorAll("#cartelera h2");
      alert("Hay " + peliculas.length + " películas en la cartelera.");
    }

    function destacarEstrenos() {
      let estrenos = document.querySelectorAll(".estreno");
      estrenos.forEach(e => e.classList.add("destacado"));
    }

    function mostrarGeneros() {
      let generos = document.querySelectorAll("[name='genero']");
      let lista = document.getElementById("generosList");
      lista.innerHTML = ""; //
      generos.forEach(g => {
        let li = document.createElement("li");
        li.classList.add("list-group-item");
        li.textContent = g.textContent;
        lista.appendChild(li);
      });
    }