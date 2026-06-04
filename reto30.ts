class CuentaBancaria {
    titular: string;
    saldo: number;
    numero: string;

    constructor(titular: string, numero: string) {
        this.titular = titular;
        this.numero = numero;
        this.saldo = 0;
    }

    depositar(monto: number): void {
        if (monto > 0) {
            this.saldo += monto;
            console.log("Depósito exitoso de $" + monto + " realizado en la cuenta " + this.numero);
        } else {
            console.log("El monto a depositar debe ser mayor a 0.");
        }
    }

    retirar(monto: number): void {
        if (monto <= 0) {
            console.log("El monto a retirar debe ser mayor a 0.");
        } else if (monto > this.saldo) {
            console.log("Fondos insuficientes. Retiro rechazado.");
        } else {
            this.saldo -= monto;
            console.log("Retiro exitoso de $" + monto + " realizado.");
        }
    }

    consultarSaldo(): void {
        console.log("Titular: " + this.titular + " | Cuenta: " + this.numero + " | Saldo actual: $" + this.saldo);
    }
}

const miCuenta = new CuentaBancaria("Miguel Caro", "1020304050");

miCuenta.consultarSaldo();
miCuenta.depositar(50000);
miCuenta.depositar(25000);
miCuenta.retirar(15000);
miCuenta.consultarSaldo();