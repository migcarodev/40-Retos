interface Empleado {
    id: number;
    nombre: string;
    cargo: string;
}

const empleados: Empleado[] = [
    { id: 1, nombre: "Andrés", cargo: "Desarrollador" },
    { id: 3, nombre: "Beatriz", cargo: "Diseñadora" },
    { id: 5, nombre: "Carlos", cargo: "Analista QA" },
    { id: 7, nombre: "Clara", cargo: "Gerente" },
    { id: 9, nombre: "David", cargo: "Soporte Técnico" }
];

const empleadoId5 = empleados.find(empleado => empleado.id === 5);

const posicionId5 = empleados.findIndex(empleado => empleado.id === 5);

const existeGerente = empleados.some(empleado => empleado.cargo === "Gerente");

console.log("Empleado encontrado con ID 5:", empleadoId5);
console.log("Posición del empleado con ID 5 en el array:", posicionId5);
console.log("¿Existe algún Gerente en la lista?:", existeGerente);