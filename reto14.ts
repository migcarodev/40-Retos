interface Estudiante {
    nombre: string;
    promedio: number;
    asistencia: number;
}

const estudiantes: Estudiante[] = [
    { nombre: "Laura", promedio: 4.5, asistencia: 95 },
    { nombre: "Pedro", promedio: 3.8, asistencia: 92 },
    { nombre: "Carlos", promedio: 4.2, asistencia: 88 },
    { nombre: "Ana", promedio: 4.0, asistencia: 93 },
    { nombre: "Sofia", promedio: 4.7, asistencia: 91 }
];

const aprobados = estudiantes.filter(estudiante => estudiante.promedio >= 4.0 && estudiante.asistencia > 90);
const nombresAprobados = aprobados.map(estudiante => estudiante.nombre).join(", ");

console.log(aprobados.length);
console.log(nombresAprobados);