const puntajes: number[] = [45, 82, 19, 95, 60, 78, 34, 88];

const ordenados = [...puntajes].sort((a, b) => b - a);
const topTres = ordenados.slice(0, 3);
const sumaTopTres = topTres.reduce((acumulador, valor) => acumulador + valor, 0);
const promedioTopTres = sumaTopTres / topTres.length;

console.log(puntajes);
console.log(ordenados);
console.log(topTres);
console.log(sumaTopTres);
console.log(promedioTopTres);