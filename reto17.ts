const notasFinales: number[] = [4.2, 2.8, 3.0, 4.9, 1.5, 3.7];

notasFinales.forEach((nota, indice) => {
    const numeroEstudiante = indice + 1;
    const estado = nota >= 3.0 ? "APROBADO" : "REPROBADO";
    console.log("Estudiante " + numeroEstudiante + " | Nota: " + nota + " | Estado: " + estado);
});