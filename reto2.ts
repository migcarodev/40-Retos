interface Producto {
    id: number;
    nombre: string;
    precio: number;
    descuento?: number;
    descripcion?: string;
}

const productoCompleto: Producto = {
    id: 101,
    nombre: "Teclado Mecánico",
    precio: 250000,
    descuento: 20000,
    descripcion: "Teclado con switches de respuesta rápida para programación y gaming."
};

const productoBasico: Producto = {
    id: 102,
    nombre: "Mousepad Estándar",
    precio: 45000
};

function mostrarProducto(prod: Producto): void {
    const descuentoAplicado = prod.descuento ? prod.descuento : 0;
    const precioFinal = prod.precio - descuentoAplicado;

    console.log(`== Producto: ${prod.nombre} ==`);
    console.log(`ID: ${prod.id}`);
    if (prod.descripcion) {
        console.log(`Descripción: ${prod.descripcion}`);
    }
    console.log(`Precio Original: $${prod.precio}`);
    if (prod.descuento) {
        console.log(`Descuento Especial: -$${prod.descuento}`);
    }
    console.log(`Precio Final a Pagar: $${precioFinal}`);

}

mostrarProducto(productoCompleto);
mostrarProducto(productoBasico);