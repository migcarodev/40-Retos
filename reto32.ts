class Estudiante {
    readonly codigo: string;
    public nombre: string;
    private notas: number[];

    constructor(codigo: string, nombre: string) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.notas = [];
    }

    agregarNota(n: number): void {
        if (n >= 0 && n <= 5.0) {
            this.notas.push(n);
        } else {
            console.log("La nota debe estar entre 0.0 y 5.0");
        }
    }

    promedio(): number {
        if (this.notas.length === 0) {
            return 0;
        }
        const suma = this.notas.reduce((acumulador, nota) => acumulador + nota, 0);
        return suma / this.notas.length;
    }

    aprobado(): boolean {
        return this.promedio() >= 3.0;
    }
}

const estudiante = new Estudiante("2026-001", "Miguel Caro");

estudiante.agregarNota(4.2);
estudiante.agregarNota(2.8);
estudiante.agregarNota(3.5);
estudiante.agregarNota(4.8);
estudiante.agregarNota(1.5);

const promFinal = estudiante.promedio();
const pasoMateria = estudiante.aprobado();

console.log("Estudiante: " + estudiante.nombre + " | Código: " + estudiante.codigo);
console.log("Promedio Final: " + promFinal.toFixed(2));
console.log("¿Aprobó la materia?: " + (pasoMateria ? "Sí ✅" : "No ❌"));