// ==================== FUNÇÕES AUXILIARES E NAVEGAÇÃO ====================

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

window.mostrarTela = function (idTela, idAncora) {
  const telaInicial = document.getElementById("tela-inicial");
  if (telaInicial) {
    telaInicial.classList.add("oculto");
  }

  const telasSecundarias = document.querySelectorAll(".fundo-azul-ferramenta");
  telasSecundarias.forEach(function (tela) {
    tela.classList.add("oculto");
  });

  const telaDestino = document.getElementById(idTela);
  if (telaDestino) {
    telaDestino.classList.remove("oculto");
  }

  if (idAncora) {
    const destino = document.getElementById(idAncora);
    if (destino) {
      destino.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};

// ==================== FUNÇÕES DE CÁLCULO (ETAPAS 1 E 2) ====================

function calcularValorComDesconto(precoOriginal, percentualDesconto) {
  const valorDesconto = precoOriginal * (percentualDesconto / 100);
  return precoOriginal - valorDesconto;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
  let saldo = valorInicial;
  const taxaDecimal = taxaMensal / 100;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo + (saldo * taxaDecimal);
    saldo = saldo + aporteMensal;
  }

  return saldo;
}

function calcularTotalDespesas(listaDespesas) {
  let total = 0;

  for (let i = 0; i < listaDespesas.length; i++) {
    total += listaDespesas[i].valor;
  }

  return total;
}

function calcularDivisao(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

// ==================== 1. CALCULADORA DE DESCONTOS ====================

const formDescontos = document.getElementById("form-descontos");

if (formDescontos) {
  formDescontos.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const precoOriginal = Number(document.getElementById("desc-preco").value);
    const percentualDesconto = Number(document.getElementById("desc-percentual").value);
    const campoErro = document.getElementById("erro-descontos");

    if (
      isNaN(precoOriginal) || precoOriginal <= 0 ||
      isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100
    ) {
      campoErro.textContent = "Informe um preço maior que zero e um desconto entre 0% e 100%.";
      return;
    }

    campoErro.textContent = "";

    const precoFinal = calcularValorComDesconto(precoOriginal, percentualDesconto);
    const valorEconomizado = precoOriginal - precoFinal;

    document.getElementById("res-desc-original").textContent = formatarMoeda(precoOriginal);
    document.getElementById("res-desc-taxa").textContent = percentualDesconto;
    document.getElementById("res-desc-economizado").textContent = formatarMoeda(valorEconomizado);
    document.getElementById("res-desc-final").textContent = formatarMoeda(precoFinal);
  });
}

// ==================== 2. CALCULADORA DE PARCELAS ====================

const formParcelas = document.getElementById("form-parcelas");

if (formParcelas) {
  formParcelas.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const valorTotal = Number(document.getElementById("parc-total").value);
    const quantidadeParcelas = Number(document.getElementById("parc-qtd").value);
    const campoErro = document.getElementById("erro-parcelas");

    if (isNaN(valorTotal) || valorTotal <= 0) {
      campoErro.textContent = "Informe um valor total maior que zero.";
      return;
    }

    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0 || !Number.isInteger(quantidadeParcelas)) {
      campoErro.textContent = "Informe uma quantidade inteira de parcelas maior que zero.";
      return;
    }

    campoErro.textContent = "";

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    document.getElementById("res-parc-total").textContent = formatarMoeda(valorTotal);
    document.getElementById("res-parc-qtd").textContent = quantidadeParcelas;
    document.getElementById("res-parc-valor").textContent = formatarMoeda(valorParcela);
  });
}

// ==================== 3. SIMULADOR DE INVESTIMENTOS ====================

const formInvestimentos = document.getElementById("form-investimentos");

if (formInvestimentos) {
  formInvestimentos.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const valorInicial = Number(document.getElementById("inv-inicial").value);
    const aporteMensal = Number(document.getElementById("inv-aporte").value);
    const taxaMensal = Number(document.getElementById("inv-taxa").value);
    const meses = Number(document.getElementById("inv-meses").value);
    const campoErro = document.getElementById("erro-investimentos");

    if (
      isNaN(valorInicial) || valorInicial < 0 ||
      isNaN(aporteMensal) || aporteMensal < 0 ||
      isNaN(taxaMensal) || taxaMensal < 0 ||
      isNaN(meses) || meses <= 0 || !Number.isInteger(meses)
    ) {
      campoErro.textContent = "Verifique os valores: período deve ser inteiro maior que zero e valores não podem ser negativos.";
      return;
    }

    campoErro.textContent = "";

    const saldoFinal = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
    const totalAportes = aporteMensal * meses;
    const totalInvestido = valorInicial + totalAportes;
    const rendimentoObtido = saldoFinal - totalInvestido;

    document.getElementById("res-inv-total").textContent = formatarMoeda(totalInvestido);
    document.getElementById("res-inv-rendimento").textContent = formatarMoeda(rendimentoObtido);
    document.getElementById("res-inv-final").textContent = formatarMoeda(saldoFinal);

    document.getElementById("res-inv-detalhes").innerHTML =
      "Investimento inicial: <strong>" + formatarMoeda(valorInicial) + "</strong><br>" +
      "Aportes (" + meses + " meses): <strong>" + formatarMoeda(totalAportes) + "</strong><br>" +
      "Taxa de rendimento: <strong>" + taxaMensal.toFixed(2).replace(".", ",") + "% ao mês</strong>";
  });
}

// ==================== 4. DIVISOR DE DESPESAS ====================

const despesas = [];

const btnAdicionarDespesa = document.getElementById("btn-adicionar-despesa");
const btnDividir = document.getElementById("btn-dividir");
const inputPessoas = document.getElementById("div-pessoas");

function atualizarResultadoDivisor() {
  const campoErro = document.getElementById("erro-divisor");
  const totalDespesas = calcularTotalDespesas(despesas);
  const quantidadePessoas = Number(inputPessoas.value);

  document.getElementById("res-div-total").textContent = formatarMoeda(totalDespesas);

  if (isNaN(quantidadePessoas) || quantidadePessoas <= 0 || !Number.isInteger(quantidadePessoas)) {
    campoErro.textContent = "Informe uma quantidade inteira de pessoas maior que zero.";
    document.getElementById("res-div-pessoas").textContent = "0";
    document.getElementById("res-div-por-pessoa").textContent = formatarMoeda(0);
    return;
  }

  campoErro.textContent = "";
  const valorPorPessoa = calcularDivisao(totalDespesas, quantidadePessoas);

  document.getElementById("res-div-pessoas").textContent = quantidadePessoas;
  document.getElementById("res-div-por-pessoa").textContent = formatarMoeda(valorPorPessoa);
}

function renderizarListaDespesas() {
  const ulLista = document.getElementById("lista-despesas");
  ulLista.innerHTML = "";

  if (despesas.length === 0) {
    ulLista.innerHTML = '<li class="lista-vazia">Nenhuma despesa adicionada ainda.</li>';
    return;
  }

  for (let i = 0; i < despesas.length; i++) {
    const item = despesas[i];
    const li = document.createElement("li");

    li.innerHTML =
      "<span>" + item.descricao + " — <strong>" + formatarMoeda(item.valor) + "</strong></span>" +
      '<button type="button" class="btn-remover" onclick="removerDespesa(' + i + ')" title="Remover despesa">🗑️</button>';

    ulLista.appendChild(li);
  }
}

window.removerDespesa = function (indice) {
  despesas.splice(indice, 1);
  renderizarListaDespesas();
  atualizarResultadoDivisor();
};

if (btnAdicionarDespesa) {
  btnAdicionarDespesa.addEventListener("click", function () {
    const inputDescricao = document.getElementById("div-descricao");
    const inputValor = document.getElementById("div-valor");
    const campoErro = document.getElementById("erro-divisor");

    const descricao = inputDescricao.value.trim();
    const valor = Number(inputValor.value);

    if (descricao === "") {
      campoErro.textContent = "Informe a descrição da despesa antes de adicionar.";
      return;
    }

    if (isNaN(valor) || valor <= 0) {
      campoErro.textContent = "Informe um valor maior que zero para a despesa.";
      return;
    }

    campoErro.textContent = "";

    despesas.push({
      descricao: descricao,
      valor: valor
    });

    inputDescricao.value = "";
    inputValor.value = "";
    inputDescricao.focus();

    renderizarListaDespesas();
    atualizarResultadoDivisor();
  });
}

if (btnDividir) {
  btnDividir.addEventListener("click", atualizarResultadoDivisor);
}

if (inputPessoas) {
  inputPessoas.addEventListener("input", atualizarResultadoDivisor);
}