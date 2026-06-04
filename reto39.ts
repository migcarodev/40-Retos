class Pila<T> {
    private items: T[];

    constructor() {
        this.items = [];
    }

    apilar(item: T): void {
        this.items.push(item);
    }

    desapilar(): T | undefined {
        if (this.vacia()) {
            console.log("Error: La pila está vacía, no se puede desapilar.");
            return undefined;
        }
        return this.items.pop();
    }

    tope(): T | undefined {
        if (this.vacia()) {
            console.log("La pila está vacía, no hay elemento en el tope.");
            return undefined;
        }
        return this.items[this.items.length - 1];
    }

    vacia(): boolean {
        return this.items.length === 0;
    }
}

console.log("--- Probando Pila de Números ---");
const pilaNumeros = new Pila<number>();

pilaNumeros.apilar(10);
pilaNumeros.apilar(20);
pilaNumeros.apilar(30);

console.log("Elemento en el tope:", pilaNumeros.tope()); 

console.log("Desapilado:", pilaNumeros.desapilar()); 
console.log("Nuevo tope:", pilaNumeros.tope()); 
console.log("¿Está vacía?:", pilaNumeros.vacia());


console.log("\n--- Probando Pila de Strings ---");
const pilaStrings = new Pila<string>();

pilaStrings.apilar("TypeScript");
pilaStrings.apilar("Lógica");
pilaStrings.apilar("Estructuras");

console.log("Elemento en el tope:", pilaStrings.tope()); 

console.log("Desapilado:", pilaStrings.desapilar()); 
console.log("Desapilado:", pilaStrings.desapilar()); 
console.log("Nuevo tope:", pilaStrings.tope()); 

pilaStrings.desapilar();
console.log("¿Está vacía después de sacar todos?:", pilaStrings.vacia());