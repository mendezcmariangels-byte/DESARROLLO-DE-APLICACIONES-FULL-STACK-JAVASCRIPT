class Cliente {
                constructor (nombre, rut) {
                    this.nombre = nombre;
                    this.rut = rut;
                }
            }
            class CuentaCorriente {
                constructor (cliente, NumeroCuenta, saldo) {
                    this.cliente = cliente;
                    this.numeroCuenta = NumeroCuenta;
                    this.saldo = saldo;
                }
                verSaldo (){
                    console.log(`${this.cliente.nombre} tiene ${this.saldo}`);
                }
                
                verDatosCuenta (){
                    console.log(`${this.cliente.nombre}, su rut es ${this.cliente.rut} tiene este número de cuenta ${this.numeroCuenta} y saldo ${this.saldo}`);
                }
                depositar(monto) {
                    if (monto > 0) {
                        this.saldo += monto;
                    }
                }
                girar(monto) {
                    if (monto <= this.saldo){
                        this.saldo -= monto;
                    }
                }
            }
            function ejecutar (){
                let cliente1 = new Cliente('Bárbara', '22222222-2');
                let cuenta1 = new CuentaCorriente (cliente1, 232323, 1500);
                cuenta1.verDatosCuenta();
                cuenta1.verSaldo ();
                cuenta1.depositar(100000);
                cuenta1.girar(50000);
                cuenta1.verSaldo ();
            }