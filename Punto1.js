function CuentaBancaria(titular, saldoInicial) {
    this.titular = titular;
    this.saldo = saldoInicial;
}

CuentaBancaria.prototype.consultarSaldo = function(){
    console.log(`Saldo actual: $${this.saldo}`);
}

CuentaBancaria.prototype.depositar = function(monto){
    this.saldo += monto;
    console.log(`Acabas de depositar: $${monto}`)
}

CuentaBancaria.prototype.extraer = function(monto){
    if(monto > this.saldo){
        console.log("Fondos insuficientes")
    }else{
        this.saldo -= monto;
        console.log(`Acabas de extraer: $${monto}`)
    }
}

const cuenta = new CuentaBancaria("Matias", 1000);

cuenta.depositar(4000);
cuenta.consultarSaldo();
cuenta.extraer(1000);