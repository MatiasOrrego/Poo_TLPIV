class CuentaBancaria {
    constructor(titular, saldoInicial) {
        this.titular = titular;
        this._saldo = saldoInicial;
    }
    get saldo() {
        return this._saldo;
    }

    set saldo(nuevoSaldo) {
        if (nuevoSaldo < 0) {
            console.log("Error: El saldo no puede ser negativo");
            return;
        }
        this._saldo = nuevoSaldo;
    }
}

const cuenta = new CuentaBancaria("Matias", 0);
cuenta.saldo = 100;
console.log(cuenta);