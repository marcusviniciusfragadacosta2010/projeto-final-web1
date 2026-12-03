// =========================================================
// TÓPICO 23: VARIÁVEIS E TIPOS DE DADOS
// =========================================================
const nomeEmpresa = "Barbearia Estilo e Tradição";
let anoFundacao = 2016;
let orcamentoGratis = true;

console.log("=== DIAGNÓSTICO DO SISTEMA ===");
console.log("Estabelecimento:", nomeEmpresa, "| Tipo:", typeof nomeEmpresa);
console.log("Ano de fundação:", anoFundacao, "| Tipo:", typeof anoFundacao);
console.log("Diagnóstico capilar gratuito:", orcamentoGratis, "| Tipo:", typeof orcamentoGratis);

// =========================================================
// TÓPICO 24: OPERADORES ARITMÉTICOS, RELACIONAIS E LÓGICOS
// =========================================================
const anoAtual = new Date().getFullYear();
let anosDeMercado = anoAtual - anoFundacao;

let valorCombo = 90;
let descontoPix = valorCombo * 0.10; // 10% de desconto
let valorFinalPix = valorCombo - descontoPix;

let clienteVip = false;
let ganhaBrinde = valorCombo >= 90 || clienteVip; // Operador lógico OU (||)

console.log(`Tradição: ${anosDeMercado} anos de portas abertas.`);
console.log(`Combo Corte + Barba: R$ ${valorCombo},00 | No Pix (10% OFF): R$ ${valorFinalPix},00`);
console.log("Cliente ganha pomada modeladora de brinde?", ganhaBrinde);

// =========================================================
// TÓPICO 25: CONDICIONAIS (if / else if / else)
// =========================================================
let hora = new Date().getHours();
let saudacao = "";

if (hora >= 5 && hora < 12) {
  saudacao = "Bom dia";
} else if (hora >= 12 && hora < 18) {
  saudacao = "Boa tarde";
} else {
  saudacao = "Boa noite";
}

// Funcionamento: das 9h às 20h (usando operador lógico &&)
let lojaAberta = hora >= 9 && hora < 20;
let mensagemStatus = lojaAberta
  ? "🟢 Cadeiras disponíveis · Aberto agora (até 20h)"
  : "🔴 Barbearia fechada · Agende para amanhã a partir das 9h";

// Atualiza também o selo visual na tela
const badgeStatus = document.getElementById("status-loja");
if (badgeStatus) {
  badgeStatus.textContent = mensagemStatus;
}

console.log(`${saudacao}! Status atual: ${mensagemStatus}`);

// =========================================================
// TÓPICO 25: ESTRUTURA DE ESCOLHA (switch)
// =========================================================
let diaSemana = new Date().getDay(); // 0 = Domingo ... 6 = Sábado
let promocaoDoDia = "";

switch (diaSemana) {
  case 1:
    promocaoDoDia = "Segunda do Respeito: 15% OFF no corte social.";
    break;
  case 2:
    promocaoDoDia = "Terça da Barba: Toalha quente + hidratação por R$ 38.";
    break;
  case 3:
    promocaoDoDia = "Quarta Pai & Filho: Segundo corte com 50% de desconto.";
    break;
  case 4:
    promocaoDoDia = "Quinta da Resenha: Combo Corte + Barba + Café especial por R$ 80.";
    break;
  case 5:
    promocaoDoDia = "Sexta do Estilo: Sobrancelha na navalha grátis em qualquer serviço.";
    break;
  case 6:
    promocaoDoDia = "Sábado Clássico: Atendimento estendido com café artesanal liberado!";
    break;
  default:
    promocaoDoDia = "Domingo de descanso. Garanta seu horário para segunda-feira!";
    break;
}

console.log("Promoção de hoje:", promocaoDoDia);

// =========================================================
// MENSAGEM DE BOAS-VINDAS (ALERT)
// =========================================================
alert(
  `${saudacao}! Bem-vindo à ${nomeEmpresa} (${anosDeMercado} anos de tradição).\n\n` +
  `Status: ${mensagemStatus}\n` +
  `Destaque de hoje: ${promocaoDoDia}`
);