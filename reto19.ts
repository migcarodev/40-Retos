const notas: number[] = [4.2, 3.8, 4.9, 2.5, 3.0, 4.5, 1.8, 3.6, 4.7, 2.9];

const sumaTotal = notas.reduce((acumulador, nota) => acumulador + nota, 0);
const promedio = sumaTotal / notas.length;

console.log("Suma total: " + sumaTotal.toFixed(2));
console.log("Promedio: " + promedio.toFixed(2));