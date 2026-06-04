interface Empleado {
    nombre: string;
    cargo: string;
    salario: number;
}

const empleados: Empleado[] = [
    { nombre: "Andrés", cargo: "Desarrollador", salario: 2500 },
    { nombre: "Beatriz", cargo: "Diseñadora", salario: 2200 },
    { nombre: "Clara", cargo: "Gerente", salario: 4000 }
];

const tarjetasEmpleados: string[] = empleados.map(empleado => "🏷 " + empleado.nombre + " - " + empleado.cargo + " - $" + empleado.salario);

tarjetasEmpleados.forEach(tarjeta => console.log(tarjeta));