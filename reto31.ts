class Producto {
    readonly id: string;
    public nombre: string;
    private precio: number;
    private stock: number;

    constructor(id: string, nombre: string, precio: number, stock: number) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    aumentarPrecio(porcentaje: number): void {
        if (porcentaje > 0) {
            this.precio += this.precio * (porcentaje / 100);
            console.log("El precio de " + this.nombre + " ha aumentado un " + porcentaje + "%.");
        }
    }

    reducirStock(cantidad: number): boolean {
        if (cantidad <= 0) {
            console.log("La cantidad a reducir debe ser mayor a 0.");
            return false;
        }
        if (cantidad > this.stock) {
            console.log("No hay suficiente stock de " + this.nombre + " para la venta.");
            return false;
        }
        this.stock -= cantidad;
        return true;
    }

    mostrarFicha(): void {
        console.log("ID: " + this.id + " | Producto: " + this.nombre + " | Precio: $" + this.precio.toFixed(2) + " | Stock: " + this.stock);
    }
}

const miProducto = new Producto("PROD-101", "Teclado Mecánico RGB", 85000, 10);

miProducto.mostrarFicha();

miProducto.aumentarPrecio(12);

const cantidadVenta = 2;
console.log("Simulando venta de " + cantidadVenta + " unidades...");

if (miProducto.reducirStock(cantidadVenta)) {
    console.log("Venta procesada con éxito.");
}

miProducto.mostrarFicha();