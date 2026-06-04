class Estudiante {
    private _notas: number[];

    constructor() {
        this._notas = [];
    }

    get BlacklistNotas(): number[] {
        return [...this._notas];
    }

    set notas(nuevasNotas: number[]) {
        const todasValidas = nuevasNotas.every(nota => nota >= 0 && nota <= 5.0);
        
        if (todasValidas) {
            this._notas = [...nuevasNotas];
        } else {
            console.log("Error: Todas las notas deben estar en el rango de 0.0 a 5.0.");
        }
    }

    get promedio(): number {
        if (this._notas.length === 0) {
            return 0;
        }
        const suma = this._notas.reduce((acumulador, nota) => acumulador + nota, 0);
        return suma / this._notas.length;
    }

    get estado(): "APROBADO" | "REPROBADO" {
        return this.promedio >= 3.0 ? "APROBADO" : "REPROBADO";
    }
}

const estudiante = new Estudiante();

console.log("--- Intento con notas válidas ---");
estudiante.notas = [4.2, 3.8, 3.0];
console.log("Notas:", estudiante.BlacklistNotas);
console.log("Promedio:", estudiante.promedio.toFixed(2));
console.log("Estado:", estudiante.estado);

console.log("--- Intento con una nota inválida ---");
estudiante.notas = [4.5, -1.0, 5.0]; 

console.log("--- Notas finales intactas ---");
console.log("Notas actuales:", estudiante.BlacklistNotas);