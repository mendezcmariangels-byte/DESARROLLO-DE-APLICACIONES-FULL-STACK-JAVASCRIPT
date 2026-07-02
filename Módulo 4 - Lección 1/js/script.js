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

    function ejecutar() {
        let persona1 = new Persona("Javier", 30, "Masculino");
        let persona2 = new Persona("Albert", 28, "Masculino");
        let persona3 = new Persona("Dayana", 31, "Femenino");
        
        persona1.caminar();
        persona2.comer();
        persona3.dormir();
    }