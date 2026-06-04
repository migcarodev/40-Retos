interface Producto {
    nombre: string;
    dias_vencimiento: number;
}

const productos: Producto[] = [
    { nombre: "Leche", dias_vencimiento: 5 },
    { nombre: "Yogur", dias_vencimiento: 12 },
    { nombre: "Arroz", dias_vencimiento: 45 },
    { nombre: "Queso", dias_vencimiento: 3 },
    { nombre: "Enlatado de Atún", dias_vencimiento: 60 }
];

// detecta si hay productos con menos de 7 días para vencer
const hayUrgentes = productos.some(producto => producto.dias_vencimiento < 7);

// verifica si TODOS los productos tienen más de 30 días de vida
const todosLargaDuracion = productos.every(producto => producto.dias_vencimiento > 30);

console.log("¿Hay productos con menos de 7 días para vencer?: " + hayUrgentes);
console.log("¿Todos los productos tienen más de 30 días de vida?: " + todosLargaDuracion);