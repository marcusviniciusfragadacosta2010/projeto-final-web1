// =========================================================
// JavaScript da landing page (tópicos 22 a 25)
// Veja o resultado em: F12 > aba Console
// =========================================================

// ETAPA 8 · Tópico 22
// Escreva um console.log dizendo que o JS está funcionando.
console.log("JavaScript da Barbearia Estilo & Tradição funcionando perfeitamente!");

// ETAPA 8 · Tópico 23: variáveis e tipos
// Crie: const nomeEmpresa (string), let anoFundacao e let anoAtual (number),
// let orcamentoGratis (boolean). Mostre no Console o typeof de uma delas.
const nomeEmpresa = "Barbearia Estilo & Tradição";
let anoFundacao = 2020;
let anoAtual = 2026;
let orcamentoGratis = true;

console.log("Tipo de dado da variável orcamentoGratis:", typeof orcamentoGratis);

// ETAPA 8 · Tópico 24: operadores
// 1) Calcule os anos de mercado (anoAtual - anoFundacao) e mostre.
let anosMercado = anoAtual - anoFundacao;
console.log("Anos de mercado:", anosMercado);

// 2) Calcule o preço de um serviço com 10% de desconto no Pix.
let valorServico = 75.00; // Ex: Combo Cabelo + Barba
let valorComDesconto = valorServico - (valorServico * 0.10);
console.log("Valor do serviço com 10% de desconto no Pix: R$", valorComDesconto.toFixed(2));

// 3) Crie ganhaBrinde = valorServico >= 100 || clienteVip  e mostre.
let clienteVip = false;
let ganhaBrinde = valorServico >= 100 || clienteVip;
console.log("Cliente ganhou brinde especial?", ganhaBrinde);

// ETAPA 8 · Tópico 25: if / else if / else
// let hora = new Date().getHours();   // hora do relógio (0 a 23)
// Monte a saudação: antes de 12 "Bom dia", antes de 18 "Boa tarde",
// senão "Boa noite". Depois, use && para dizer se a loja está
// ABERTA (das 9h às 18h) ou fechada.
let hora = new Date().getHours();
let saudacao = "";

if (hora < 12) {
    saudacao = "Bom dia";
} else if (hora < 18) {
    saudacao = "Boa tarde";
} else {
    saudacao = "Boa noite";
}

console.log("Saudação baseada na hora (" + hora + "h):", saudacao);

if (hora >= 9 && hora < 18) {
    console.log("Status da Loja: ABERTA (Funcionamento das 9h às 18h)");
} else {
    console.log("Status da Loja: FECHADA no momento");
}

// ETAPA 8 · Tópico 25: switch
// let diaSemana = new Date().getDay();  // 0 = domingo ... 6 = sábado
// Crie uma promoção diferente para pelo menos 3 dias (case + break)
// e um default. Mostre no Console.
let diaSemana = new Date().getDay();
let promocaoDoDia = "";

switch (diaSemana) {
    case 1:
        promocaoDoDia = "Segunda do Corte: R$ 5,00 de desconto no corte tradicional!";
        break;
    case 3:
        promocaoDoDia = "Quarta do Combo: Cabelo + Barba com valor promocional!";
        break;
    case 5:
        promocaoDoDia = "Sexta do Visual: Bebida gelada cortesia da casa!";
        break;
    default:
        promocaoDoDia = "Fique ligado em nossas novidades e agende seu horário!";
        break;
}

console.log("Promoção de hoje:", promocaoDoDia);

// Por último: UM alert com a saudação, o nome da empresa e a promoção.
alert(`${saudacao}! Bem-vindo à ${nomeEmpresa}.\n\nPromoção de hoje: ${promocaoDoDia}`);