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
        if(isNaN(preco) || preco <= 0) throw new Error('Informe um preço válido (>0).');
        if(isNaN(desconto) || desconto <= 0) throw new Error('Desconto deve ser (>0).');
        if(isNaN(taxa) || taxa <= 0) throw new Error('Taxa deve ser (>0).');
        if(isNaN(parcelas) || parcelas <= 0) throw new Error('Numero de parcelas deve ser (>1).'); 
        
        //calculo
        const precoComDesconto = preco * (1-desconto/100);
        const i = taxa * (1-desconto/100);
        const precoComDesconto = preco * (1-desconto/100);
        const precoComDesconto = preco * (1-desconto/100);
        


    
    
    

