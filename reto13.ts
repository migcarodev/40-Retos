interface Producto {
    nombre: string;
    precio: number;
    descuento: number;
}

const productos: Producto[] = [
    { nombre: "Televisor", precio: 500, descuento: 10 },
    { nombre: "Smartphone", precio: 800, descuento: 25 },
    { nombre: "Auriculares", precio: 60, descuento: 30 },
    { nombre: "Teclado", precio: 40, descuento: 15 },
    { nombre: "Laptop", precio: 1200, descuento: 40 }
];

const productosConGranDescuento = productos.filter(producto => producto.descuento > 20);

productosConGranDescuento.forEach(producto => {
    const precioFinal = producto.precio * (1 - producto.descuento / 100);
    console.log("Producto: " + producto.nombre + " | Precio Original: $" + producto.precio + " | Descuento: " + producto.descuento + "% | Precio Final: $" + precioFinal.toFixed(2));
});