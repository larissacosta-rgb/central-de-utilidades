// 1. Função pura: recebe dados por parâmetro e retorna o valor final
function calcularValorComDesconto(precoOriginal, percentualDesconto) {
  const valorDesconto = precoOriginal * (percentualDesconto / 100);
  const precoFinal = precoOriginal - valorDesconto;
  return precoFinal;
}

// 2. Função de interação com o usuário
function executarCalculadoraDescontos() {
  const precoOriginal = Number(prompt("Informe o preço original do produto (R$):"));
  const percentualDesconto = Number(prompt("Informe o percentual de desconto (%):"));

  // Validação: verifica se não é número (isNaN) ou se os valores são inválidos
  if (isNaN(precoOriginal) || isNaN(percentualDesconto) || precoOriginal <= 0 || percentualDesconto < 0 || percentualDesconto > 100) {
    alert("Dados inválidos! Informe um preço maior que zero e um desconto entre 0% e 100%.");
    return; // Encerra a função antecipadamente se houver erro
  }

  const precoFinal = calcularValorComDesconto(precoOriginal, percentualDesconto);
  const valorEconomizado = precoOriginal - precoFinal;

  alert(
    "--- Resultado: Calculadora de Descontos ---\n" +
    "Preço original: R$ " + precoOriginal.toFixed(2) + "\n" +
    "Desconto aplicado: " + percentualDesconto + "%\n" +
    "Você economizou: R$ " + valorEconomizado.toFixed(2) + "\n" +
    "Preço final: R$ " + precoFinal.toFixed(2)
  );
}
function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function executarCalculadoraParcelas() {
  const valorTotal = Number(prompt("Informe o valor total da compra (R$):"));
  const quantidadeParcelas = Number(prompt("Informe a quantidade de parcelas:"));

  if (isNaN(valorTotal) || valorTotal <= 0) {
    alert("Valor total inválido! Informe um valor maior que zero.");
    return;
  }

  if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || !Number.isInteger(quantidadeParcelas)) {
    alert("Quantidade de parcelas inválida! Informe um número inteiro maior que zero.");
    return;
  }

  const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

  alert(
    "--- Resultado: Calculadora de Parcelas ---\n" +
    "Valor total: R$ " + valorTotal.toFixed(2) + "\n" +
    "Quantidade de parcelas: " + quantidadeParcelas + "x\n" +
    "Valor de cada parcela: R$ " + valorParcela.toFixed(2)
  );
}
function simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
  let saldo = valorInicial; // Começa com o valor inicial e vai acumulando
  const taxaDecimal = taxaMensal / 100;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo + (saldo * taxaDecimal); // 1º: aplica o rendimento do mês
    saldo = saldo + aporteMensal;          // 2º: adiciona o aporte ao final do mês
  }

  return saldo;
}

function executarSimuladorInvestimentos() {
  const valorInicial = Number(prompt("Investimento inicial (R$):"));
  const aporteMensal = Number(prompt("Aporte mensal (R$):"));
  const taxaMensal = Number(prompt("Taxa de rendimento mensal (%):"));
  const meses = Number(prompt("Período do investimento (em meses):"));

  if (
    isNaN(valorInicial) || valorInicial < 0 ||
    isNaN(aporteMensal) || aporteMensal < 0 ||
    isNaN(taxaMensal) || taxaMensal < 0 ||
    isNaN(meses) || meses <= 0 || !Number.isInteger(meses)
  ) {
    alert("Dados inválidos! Verifique os valores informados.");
    return;
  }

  const saldoFinal = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
  const totalInvestido = valorInicial + (aporteMensal * meses);
  const rendimentoObtido = saldoFinal - totalInvestido;

  alert(
    "--- Resultado da Simulação ---\n" +
    "Total investido: R$ " + totalInvestido.toFixed(2) + "\n" +
    "Rendimento obtido: R$ " + rendimentoObtido.toFixed(2) + "\n" +
    "Saldo final: R$ " + saldoFinal.toFixed(2)
  );
}
function calcularDivisao(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

function executarDivisorDespesas() {
  let totalDespesas = 0;
  let valorDespesa;

  do {
    valorDespesa = Number(prompt("Informe o valor da despesa (ou digite 0 para encerrar):"));

    if (isNaN(valorDespesa) || valorDespesa < 0) {
      alert("Valor inválido! Digite um valor positivo ou 0 para finalizar.");
    } else if (valorDespesa > 0) {
      totalDespesas += valorDespesa; // Soma apenas valores válidos maiores que zero
    }
  } while (valorDespesa !== 0);

  if (totalDespesas === 0) {
    alert("Nenhuma despesa foi informada.");
    return;
  }

  const quantidadePessoas = Number(prompt("Informe a quantidade de pessoas para dividir:"));

  if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || !Number.isInteger(quantidadePessoas)) {
    alert("Quantidade de pessoas inválida! Informe um número inteiro maior que zero.");
    return;
  }

  const valorPorPessoa = calcularDivisao(totalDespesas, quantidadePessoas);

  alert(
    "--- Resultado: Divisor de Despesas ---\n" +
    "Total das despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
    "Quantidade de pessoas: " + quantidadePessoas + "\n" +
    "Valor por pessoa: R$ " + valorPorPessoa.toFixed(2)
  );
}
function iniciarSistema() {
  let opcao;

  do {
    opcao = prompt(
      "=== CENTRAL DE UTILIDADES ===\n" +
      "Escolha uma ferramenta:\n" +
      "1 - Calculadora de Descontos\n" +
      "2 - Calculadora de Parcelas\n" +
      "3 - Simulador de Investimentos\n" +
      "4 - Divisor de Despesas\n" +
      "0 - Sair"
    );

    switch (opcao) {
      case "1":
        executarCalculadoraDescontos();
        break;
      case "2":
        executarCalculadoraParcelas();
        break;
      case "3":
        executarSimuladorInvestimentos();
        break;
      case "4":
        executarDivisorDespesas();
        break;
      case "0":
      case null: // Caso o usuário clique em "Cancelar"
        alert("Encerrando a Central de Utilidades.");
        break;
      default:
        alert("Opção inválida! Escolha um número de 0 a 4.");
    }
  } while (opcao !== "0" && opcao !== null);
}

// Inicia automaticamente ao carregar a página
iniciarSistema();