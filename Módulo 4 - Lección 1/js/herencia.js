class Persona {
    constructor(nombre, edad, sexo) {
        this.nombre = nombre;
        this.edad = edad;
        this.sexo = sexo;
    }
    comer() {
        console.log(`${this.nombre} está comiendo.`);
    }   
    caminar() {
        console.log(`${this.nombre} está caminando.`);
    } 
    dormir() {
        console.log(`${this.nombre} está durmiendo.`);
    }

}   

class Relator extends Persona {
        constructor(nombre, edad, sexo, experiencia) {
            super(nombre, edad, sexo);
            this.experiencia = experiencia;
        }
        verExperiencia() {
            console.log(`Tiene ${this.experiencia} años de experiencia.`);
        }
    }
class Estudiante extends Persona 
{
    constructor(nombre, edad, sexo, carrera, semestre) {
        super(nombre, edad, sexo);
        this.carrera = carrera;
        this.semestre = semestre;
    }

    verCarrera() {
        console.log(`Estudia ${this.carrera}.`);
    }

    verSemestre() {
        console.log(`Está en el semestre ${this.semestre}.`);
    }
    
    }

function ejecutar() {
    
    let relator1 = new Relator("María", 45, "Femenino", 20);
    let estudiante1 = new Estudiante("Javier", 30, "Masculino", "Ingeniería", 5);
    estudiante1.comer();
    estudiante1.verCarrera();
    estudiante1.verSemestre();
    relator1.comer();
    relator1.verExperiencia();
        
           }