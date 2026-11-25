function criarBanco() {
  let saldo = 100;

  function consultarSaldo() {
    return saldo;
  }

  function depositar(valorParaDeposito) {
    if (valorParaDeposito <= 0) {
      return "Só são aceitos depósitos a partir de R$ 1,00";
    } else {
      let total = (saldo += valorParaDeposito);

      return total;
    }
  }

  function sacar(valorParaSaque) {
    if (saldo < valorParaSaque) {
      return "Saldo Insuficiente";
    } else {
      saldo -= valorParaSaque;
    }

    return saldo;
  }
  return {
    consultarSaldo,
    depositar,
    sacar,
  };
}

const meuBanco = criarBanco();

console.log(
  meuBanco.depositar(200),
  meuBanco.depositar(-50),

  meuBanco.sacar(100),
  meuBanco.consultarSaldo(),
);
