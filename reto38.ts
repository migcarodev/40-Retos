abstract class Animal {
    public nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    abstract hacerSonido(): void;

    comer(): void {
        console.log(this.nombre + " está comiendo.");
    }
}

class Perro extends Animal {
    constructor(nombre: string) {
        super(nombre);
    }

    hacerSonido(): void {
        console.log(this.nombre + " dice: ¡Guau guau!");
    }
}

class Gato extends Animal {
    constructor(nombre: string) {
        super(nombre);
    }

    hacerSonido(): void {
        console.log(this.nombre + " dice: ¡Miau!");
    }
}

class Vaca extends Animal {
    constructor(nombre: string) {
        super(nombre);
    }

    hacerSonido(): void {
        console.log(this.nombre + " dice: ¡Muuu!");
    }
}

const animales: Animal[] = [
    new Perro("Firulais"),
    new Gato("Michi"),
    new Vaca("Lola")
];

animales.forEach(animal => {
    animal.hacerSonido();
    animal.comer();
    console.log("---");
});