type Libro = {
    readonly isbn: string;
    titulo: string;
    autor: string;
    paginas: number;
    anio: number;
    generos?: string[];
};

const libro1: Libro = {
    isbn: "978-0142437230",
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    paginas: 864,
    anio: 1605,
    generos: ["Clásico", "Satira"]
};

const libro2: Libro = {
    isbn: "978-0451524935",
    titulo: "1984",
    autor: "George Orwell",
    paginas: 328,
    anio: 1949
};

libro1.anio = 1615;

if (!libro2.generos) {
    libro2.generos = [];
}
libro2.generos.push("Distopía");

console.log(libro1);
console.log(libro2);