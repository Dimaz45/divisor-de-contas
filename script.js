// Guardar os elementos da página em variáveis, para os podermos usar abaixo
const campoTotal = document.getElementById("total");
const campoPessoas = document.getElementById("pessoas");
const botaoMenos = document.getElementById("menos");
const botaoMais = document.getElementById("mais");
const botoesGorjeta = document.querySelectorAll("[data-gorjeta]");
const textoPorPessoa = document.getElementById("porPessoa");
const textoTotalFinal = document.getElementById("totalFinal");
const textoAviso = document.getElementById("aviso");

// A gorjeta escolhida (em %). Começa em 0.
let gorjeta = 0;

// Formata um número como dinheiro em português, por exemplo "12,50 €"
function formatarEuros(valor) {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
  }).format(valor);
}

// Faz as contas e atualiza o resultado no ecrã
function calcular() {
  const total = parseFloat(campoTotal.value) || 0;
  const pessoas = parseInt(campoPessoas.value, 10);

  // Validação: precisamos de pelo menos 1 pessoa
  if (!pessoas || pessoas < 1) {
    textoAviso.textContent = "Indica pelo menos 1 pessoa.";
    textoPorPessoa.textContent = formatarEuros(0);
    textoTotalFinal.textContent = formatarEuros(0);
    return;
  }
  textoAviso.textContent = "";

  const totalComGorjeta = total * (1 + gorjeta / 100);
  const porPessoa = totalComGorjeta / pessoas;

  textoPorPessoa.textContent = formatarEuros(porPessoa);
  textoTotalFinal.textContent = formatarEuros(totalComGorjeta);
}

// Sempre que o utilizador escreve num campo, recalcular
campoTotal.addEventListener("input", calcular);
campoPessoas.addEventListener("input", calcular);

// Botões - e +
botaoMenos.addEventListener("click", () => {
  const atual = parseInt(campoPessoas.value, 10) || 1;
  campoPessoas.value = Math.max(1, atual - 1); // nunca abaixo de 1
  calcular();
});

botaoMais.addEventListener("click", () => {
  const atual = parseInt(campoPessoas.value, 10) || 1;
  campoPessoas.value = atual + 1;
  calcular();
});

// Botões de gorjeta: marcar o escolhido e desmarcar os outros
botoesGorjeta.forEach((botao) => {
  botao.addEventListener("click", () => {
    gorjeta = Number(botao.dataset.gorjeta);
    botoesGorjeta.forEach((b) => b.setAttribute("aria-pressed", "false"));
    botao.setAttribute("aria-pressed", "true");
    calcular();
  });
});

// Cálculo inicial quando a página abre
calcular();
