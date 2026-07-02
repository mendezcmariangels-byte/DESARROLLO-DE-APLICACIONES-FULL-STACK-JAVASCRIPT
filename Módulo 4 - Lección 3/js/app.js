const academia = new Academia("Academia Tech");

const curso1 = new Curso("Javascript", "Aprende las bases de javascript");
const curso2 = new Curso("HTML y CSS", "Diseña y estructura páginas web");
const curso3 = new Curso("Bootstrap", "Crea interfaces de forma rápida");

academia.agregarCurso(curso1);
academia.agregarCurso(curso2);
academia.agregarCurso(curso3);

function mostrarCursos() {
  let contenedor = document.getElementById("contenedorCursos");

  for (let i = 0; i < academia.cursos.length; i++) {
    contenedor.innerHTML += `
      <div class="col-md-4">
        <div class="card curso shadow">
          <div class="card-body">

            <h4 name="nombre">
              ${academia.cursos[i].nombre}
            </h4>

            <p name="nombre">
              ${academia.cursos[i].descripcion}
            </p>

          </div>
        </div>
      </div>
    `;
  }
}

function actualizarCatalogo() {
  let titulo = document.getElementById("titulo");
  titulo.innerHTML = "Academia Tech - Cursos Actualizados";

  let cursos = document.getElementsByClassName("curso");
  for (let i = 0; i < cursos.length; i++) {
    cursos[i].style.backgroundColor = "#586993";
  }

  let nombres = document.getElementsByName("nombre");
  for (let i = 0; i < nombres.length; i++) {
    nombres[i].style.color = "#fff";
  }

  let parrafos = document.getElementsByTagName("p");
  for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].innerHTML += " Inscripciones abiertas.";
  }
}

mostrarCursos();