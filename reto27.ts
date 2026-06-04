interface Curso {
    codigo: string;
    nombre: string;
    creditos: number;
    aprobado: boolean;
}

const cursos: Curso[] = [
    { codigo: "INF-01", nombre: "Introducción a la Ingeniería", creditos: 3, aprobado: true },
    { codigo: "MAT-02", nombre: "Álgebra y Geometría", creditos: 4, aprobado: true },
    { codigo: "PROG-03", nombre: "TypeScript y Lógica Aplicada", creditos: 4, aprobado: false },
    { codigo: "FIS-04", nombre: "Física Mecánica", creditos: 4, aprobado: true },
    { codigo: "HUM-05", nombre: "Competencias Comunicativas", creditos: 2, aprobado: false }
];

cursos.forEach(curso => {
    const estado = curso.aprobado ? "✅ Aprobado" : "❌ Reprobado";
    console.log("[" + curso.codigo + "] " + curso.nombre + " | Créditos: " + curso.creditos + " | Estado: " + estado);
});

const cursosAprobados = cursos.filter(curso => curso.aprobado);

const totalCreditosAprobados = cursosAprobados.reduce((acumulador, curso) => acumulador + curso.creditos, 0);

const porcentajeAprobados = (cursosAprobados.length / cursos.length) * 100;

console.log("Total de créditos aprobados: " + totalCreditosAprobados);
console.log("Porcentaje de cursos aprobados: " + porcentajeAprobados + "%");