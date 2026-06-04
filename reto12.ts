const paisesVisitados: string[] = ["Francia", "Italia", "España", "Francia", "Japón", "Italia", "Canadá"];

const paisesUnicos = new Set<string>(paisesVisitados);

console.log(paisesUnicos.size);

const listaOrdenada = Array.from(paisesUnicos).sort();

console.log(listaOrdenada);