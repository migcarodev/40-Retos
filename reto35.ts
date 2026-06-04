interface MedioPago {
    usuario: string;
    pagar(monto: number): void;
}

class PagoTarjeta implements MedioPago {
    usuario: string;

    constructor(usuario: string) {
        this.usuario = usuario;
    }

    pagar(monto: number): void {
        console.log("Procesando pago con Tarjeta de Crédito/Débito por $" + monto + " para el usuario " + this.usuario + ". (Verificando fondos con el banco...)");
    }
}

class PagoEfectivo implements MedioPago {
    usuario: string;

    constructor(usuario: string) {
        this.usuario = usuario;
    }

    pagar(monto: number): void {
        console.log("Pago en Efectivo registrado por $" + monto + " para el usuario " + this.usuario + ". (Esperando depósito en punto de recaudo autorizado...)");
    }
}

class PagoTransferencia implements MedioPago {
    usuario: string;

    constructor(usuario: string) {
        this.usuario = usuario;
    }

    pagar(monto: number): void {
        console.log("Transferencia bancaria exitosa de $" + monto + " desde la cuenta de " + this.usuario + ". (Código de confirmación generado)");
    }
}

const pagos: MedioPago[] = [
    new PagoTarjeta("Miguel Caro"),
    new PagoEfectivo("Angel Suarez"),
    new PagoTransferencia("Miguel Caro")
];

const montoAPagar = 45000;

pagos.forEach(medio => {
    medio.pagar(montoAPagar);
});