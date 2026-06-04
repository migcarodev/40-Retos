interface Jugador {
    nombre: string;
    puntaje: number;
}

const jugadores: Jugador[] = [
    { nombre: "Laura", puntaje: 2500 },
    { nombre: "Pedro", puntaje: 1800 },
    { nombre: "Carlos", puntaje: 3100 },
    { nombre: "Ana", puntaje: 2900 },
    { nombre: "Sofia", puntaje: 4200 },
    { nombre: "David", puntaje: 1500 }
];

const ordenados = [...jugadores].sort((a, b) => b.puntaje - a.puntaje);

const topTres = ordenados.slice(0, 3);

topTres.forEach((jugador, indice) => {
    console.log("🏆 " + (indice + 1) + ". " + jugador.nombre + " - " + jugador.puntaje);
});

const todosLosNombres = jugadores.map(jugador => jugador.nombre).join(", ");

console.log(todosLosNombres);