function retirar(saldo: number, monto: number): number {
    if (monto < 0) {
        throw new Error("El monto a retirar no puede ser negativo.");
    }
    if (monto > saldo) {
        throw new Error("Fondos insuficientes para realizar el retiro.");
    }
    return saldo - monto;
}
let saldoActual = 500;

try {
    saldoActual = retirar(saldoActual, 100);
    console.log("Retiro exitoso. Nuevo saldo: " + saldoActual);
} catch (error: any) {
    console.log("Error: " + error.message);
}

try {
    saldoActual = retirar(saldoActual, -50);
    console.log("Retiro exitoso. Nuevo saldo: " + saldoActual);
} catch (error: any) {
    console.log("Error: " + error.message);
}

try {
    saldoActual = retirar(saldoActual, 1000);
    console.log("Retiro exitoso. Nuevo saldo: " + saldoActual);
} catch (error: any) {
    console.log("Error: " + error.message);
}