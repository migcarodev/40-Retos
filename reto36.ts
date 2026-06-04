interface Conducible {
    velocidadMax: number;
    arrancar(): void;
    detener(): void;
}

class Auto implements Conducible {
    velocidadMax: number;

    constructor() {
        this.velocidadMax = 180;
    }

    arrancar(): void {
        console.log("El auto enciende el motor, luces listas y acelera hasta un máximo de " + this.velocidadMax + " km/h.");
    }

    detener(): void {
        console.log("El auto aplica los frenos ABS y se detiene por completo.");
    }
}

class Moto implements Conducible {
    velocidadMax: number;

    constructor() {
        this.velocidadMax = 120;
    }

    arrancar(): void {
        console.log("La moto ruge, el conductor se acomoda el casco y arranca a gran velocidad (Máx: " + this.velocidadMax + " km/h).");
    }

    detener(): void {
        console.log("La moto disminuye la marcha y baja el pie de apoyo para detenerse.");
    }
}

class Bicicleta implements Conducible {
    velocidadMax: number;

    constructor() {
        this.velocidadMax = 35;
    }

    arrancar(): void {
        console.log("El ciclista se sube al sillín, empieza a pedalear fuertemente y alcanza " + this.velocidadMax + " km/h.");
    }

    detener(): void {
        console.log("La bicicleta frena con las manetas del manubrio y se detiene suavemente.");
    }
}

const vehiculos: Conducible[] = [
    new Auto(),
    new Moto(),
    new Bicicleta()
];

vehiculos.forEach(vehiculo => {
    vehiculo.arrancar();
    vehiculo.detener();
    console.log("---");
});