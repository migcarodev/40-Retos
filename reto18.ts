interface Evento {
    descripcion: string;
    prioridad: "alta" | "media" | "baja";
}

const eventos: Evento[] = [
    { descripcion: "Actualizar servidores de producción", prioridad: "alta" },
    { descripcion: "Revisar correos secundarios", prioridad: "baja" },
    { descripcion: "Reunión de avance de proyecto", prioridad: "media" },
    { descripcion: "Corregir bug crítico en pasarela de pago", prioridad: "alta" }
];

eventos.forEach(evento => {
    let emoji = "";
    if (evento.prioridad === "alta") {
        emoji = "🔴";
    } else if (evento.prioridad === "media") {
        emoji = "🟡";
    } else if (evento.prioridad === "baja") {
        emoji = "🟢";
    }
    console.log(emoji + " [" + evento.prioridad.toUpperCase() + "] - " + evento.descripcion);
});