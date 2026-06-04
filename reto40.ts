interface ConId {
    id: number;
}

class Repositorio<T extends ConId> {
    private elementos: T[];

    constructor() {
        this.elementos = [];
    }

    agregar(item: T): void {
        const existe = this.elementos.some(elem => elem.id === item.id);
        if (existe) {
            console.log("Error: Ya existe un elemento con el ID " + item.id);
        } else {
            this.elementos.push(item);
        }
    }

    buscarPorId(id: number): T | undefined {
        return this.elementos.find(elem => elem.id === id);
    }

    eliminar(id: number): boolean {
        const indice = this.elementos.findIndex(elem => elem.id === id);
        if (indice !== -1) {
            this.elementos.splice(indice, 1);
            return true;
        }
        return false;
    }

    todos(): T[] {
        return [...this.elementos];
    }
}

interface Producto extends ConId {
    nombre: string;
    precio: number;
}

interface Usuario extends ConId {
    username: string;
    rol: string;
}

console.log("--- Probando Repositorio de Productos ---");
const repoProductos = new Repositorio<Producto>();

repoProductos.agregar({ id: 101, nombre: "Mouse Óptico", precio: 45000 });
repoProductos.agregar({ id: 102, nombre: "Teclado Mecánico", precio: 120000 });
repoProductos.agregar({ id: 101, nombre: "Intento Duplicado", precio: 0 }); // Error de ID

console.log("Todos los productos:", repoProductos.todos());

const prodBuscado = repoProductos.buscarPorId(102);
console.log("Producto encontrado (ID 102):", prodBuscado);

repoProductos.eliminar(101);
console.log("Productos después de eliminar el ID 101:", repoProductos.todos());


console.log("\n--- Probando Repositorio de Usuarios ---");
const repoUsuarios = new Repositorio<Usuario>();

repoUsuarios.agregar({ id: 1, username: "mario_dev", rol: "Admin" });
repoUsuarios.agregar({ id: 2, username: "ana_g", rol: "User" });

console.log("Todos los usuarios:", repoUsuarios.todos());

const usuarioBuscado = repoUsuarios.buscarPorId(1);
if (usuarioBuscado) {
    console.log("Usuario " + usuarioBuscado.username + " tiene el rol: " + usuarioBuscado.rol);
}