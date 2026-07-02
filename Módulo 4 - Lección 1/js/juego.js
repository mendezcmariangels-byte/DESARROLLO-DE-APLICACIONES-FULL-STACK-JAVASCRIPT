class Personaje {
   // Atributos privados
     #nombre;
      #vida;
    
     constructor(nombre) {
        this.#nombre = nombre;
        this.#vida = 100;
     }
    
     recibirDaño(cantidad) {
        this.#vida -= cantidad;
        if (this.#vida < 0) {
        this.#vida = 0;
         }
     }
     
     curar(cantidad) {
        this.#vida += cantidad;
        if (this.#vida > 100) {
        this.#vida = 100;
        }
     }
    
     mostrarVida() {
        console.log(`El personaje ${this.#nombre} tiene ${this.#vida} de vida actual.`);
    }
    getVida() {
        return this.#vida;
    }   
    getNombre() {
        return this.#nombre;
    }
}   

    function ejecutar (){
        let heroe1 = new Personaje(`Max`);
        let heroe2 = new Personaje(`Logan`);

        heroe1.recibirDaño(50);
        heroe1.mostrarVida();

        heroe2.recibirDaño(30);
        heroe2.mostrarVida();

        heroe1.curar(20);
        heroe1.mostrarVida();
        heroe2.curar(20);
        heroe2.mostrarVida();

        console.log(`La vida de ${heroe1.getNombre()} es: ${heroe1.getVida()}`);
        console.log(`La vida de ${heroe2.getNombre()} es: ${heroe2.getVida()}`);

        console.log(`Mira que buen nombre tiene el personaje: ${heroe1.getNombre()}`);
        console.log(`Mira que buen nombre tiene el personaje: ${heroe2.getNombre()}`);
    }