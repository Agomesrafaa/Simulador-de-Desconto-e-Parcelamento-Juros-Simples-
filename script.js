document.addEventListener('DOMContentLoaded', function() {
    // Utilitário para formatar moeda (R$)
function moedaBR(valor) {
    return new Intl.NumberFormat('pt-Br', {style: 'currency', currency:'BRL'}). format(valor);
}

// normalizar entrada (troca vírgula por ponto e converte para número)
function toNumber(val) {
    if(typeof val=== 'number') return val;
    if (!val && val !== 0) return NaN;
    return parseFloat(String(val).trim().replace(',', '.'))
}

const form = document.getElementById('form');
const erro = document.getElementById('erro');
const resultados = document.getElementById('resultados');
const tabelaSecao = document.getElementById('tabelaSecao');
const outPrecoComDesconto = document.getElementById('precoComDesconto');
const outValorParcela = document.getElementById('valorParcela');
const outTotalPagar = document.getElementById('totalPagar');
const outEconomia = document.getElementById('economia');

if (!form){
    console.error('form não encontrado (id="form"). Verifique o HMTL.');
    return;
}
form.addEventListener('submit', function (e){
    e.preventDefault();
    erro.textContent = '' ;

    try{
        //Ler entradas (aceita vírgula em números)
       const preco = toNumber(document.getElementById('preco').value);
       const desconto = toNumber(desconto.getElementById('taxa').value);
       const taxa = toNumber(document.getElementById('taxa').value);
       const parcelasRaw = toNumber(document.getElementById('parcelas').value);
       const parcelas = toNumber(document.getElementById('parcelasRaw').replace(',',''),10);

       //validações


