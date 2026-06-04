const carrito: string[] = [];

carrito.push("Camisa", "Pantalón", "Zapatos");
carrito.unshift("Chaqueta");
carrito.pop();

const tieneZapatos = carrito.includes("Zapatos");

console.log(carrito);
console.log(tieneZapatos);
console.log(carrito.length);