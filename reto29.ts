class Libro {
    titulo: string;
    autor: string;
    paginas: number;
    prestado: boolean;

    constructor(titulo: string, autor: string, paginas: number) {
        this.titulo = titulo;
        this.autor = autor;
        this.paginas = paginas;
        this.prestado = false;
    }

    prestar(): void {
        if (!this.prestado) {
            this.prestado = true;
            console.log("El libro '" + this.titulo + "' ha sido prestado con éxito.");
        } else {
            console.log("Lo siento, '" + this.titulo + "' ya se encuentra prestado.");
        }
    }

    devolver(): void {
        if (this.prestado) {
            this.prestado = false;
            console.log("El libro '" + this.titulo + "' ha sido devuelto.");
        } else {
            console.log("El libro '" + this.titulo + "' ya estaba en la biblioteca.");
        }
    }

    estado(): void {
        const situacion = this.prestado ? "Prestado ❌" : "Disponible en biblioteca ✅";
        console.log("Libro: " + this.titulo + " | Autor: " + this.autor + " | Páginas: " + this.paginas + " | Estado: " + situacion);
    }
}

const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", 496);
const libro2 = new Libro("El alquimista", "Paulo Coelho", 192);

libro1.estado();
libro1.prestar();
libro1.estado();
libro1.prestar();

console.log("---");

libro2.estado();
libro2.devolver();
libro2.prestar();
libro2.devolver();
libro2.estado();