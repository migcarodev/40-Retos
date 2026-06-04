interface Producto {
    nombre: string;
    bodega: "A" | "B" | "C";
    unidades: number;
}

const inventario: Producto[] = [
    { nombre: "Televisor", bodega: "A", unidades: 15 },
    { nombre: "Smartphone", bodega: "B", unidades: 30 },
    { nombre: "Auriculares", bodega: "A", unidades: 50 },
    { nombre: "Teclado", bodega: "C", unidades: 25 },
    { nombre: "Laptop", bodega: "B", unidades: 10 },
    { nombre: "Monitor", bodega: "C", unidades: 12 }
];

const totalesPorBodega = inventario.reduce((acumulador, producto) => {
    acumulador[producto.bodega] += producto.unidades;
    return acumulador;
}, { A: 0, B: 0, C: 0 });

console.log(totalesPorBodega);