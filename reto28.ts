interface Venta {
    id: number;
    vendedor: string;
    monto: number;
    region: "Norte" | "Sur" | "Centro";
}

const ventas: Venta[] = [
    { id: 1, vendedor: "Andrés", monto: 1500, region: "Norte" },
    { id: 2, vendedor: "Beatriz", monto: 2300, region: "Centro" },
    { id: 3, vendedor: "Carlos", monto: 1200, region: "Sur" },
    { id: 4, vendedor: "Andrés", monto: 3100, region: "Centro" },
    { id: 5, vendedor: "Clara", monto: 1800, region: "Norte" },
    { id: 6, vendedor: "Beatriz", monto: 2500, region: "Sur" }
];

const ventaMayorMonto = [...ventas].sort((a, b) => b.monto - a.monto)[0];

const totalesPorRegion = ventas.reduce((acumulador, venta) => {
    acumulador[venta.region] += venta.monto;
    return acumulador;
}, { Norte: 0, Sur: 0, Centro: 0 });

const vendedoresUnicos = Array.from(new Set(ventas.map(venta => venta.vendedor)));

console.log(ventaMayorMonto);
console.log(totalesPorRegion);
console.log(vendedoresUnicos);