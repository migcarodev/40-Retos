interface Vehiculo {
readonly placa: string;
 marca: string;
 modelo: string;
 año: number;
 kilometraje: number;
 disponible: boolean;

}

const Vehiculo1: Vehiculo = {
    placa: 'ABC000',
    marca: "Kia",
    modelo: 'megan',
    año: 2014,
    kilometraje: 5000,
    disponible: true
}

const Vehiculo2: Vehiculo = {
    placa: "ABC001",
    marca: "Renault",
    modelo: 'DUSTER',
    año: 2016,
    kilometraje: 10000,
    disponible: false
}

const Vehiculo3: Vehiculo = {
    placa: "ABC011",
    marca: "NISSAN",
    modelo: 'VERSA',
    año: 2022,
    kilometraje: 14000,
    disponible: true
}

console.log('==carros==')
console.log('placa', Vehiculo2.placa)
console.log("marca", Vehiculo2.marca)
console.log('modelo', Vehiculo2.modelo)
console.log('ano', Vehiculo2.modelo)
console.log('kilometraje', Vehiculo2.kilometraje)
console.log('disponible', Vehiculo2.disponible)