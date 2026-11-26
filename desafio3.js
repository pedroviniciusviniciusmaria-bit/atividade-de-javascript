//questao 1 ------------------------------------------------------------------------------
let nome="computador";
let preco=1200;
let marca="gygabyte";

console.log("nos vendemos "+nome+" custando: "+preco+ " da marca "+ marca);
//questao 2 -------------------------------------------------------------------------------
let nomevisitante="pedro";
let destinoviagem="curitiba";

alert("bem vindo " +nomevisitante+ " seu destino é para "+ destinoviagem);
//questao 3 --------------------------------------------------------------------------------
let curso="ads";
let cargahora=1200;

document.write("<p>bem vindo ao curso de: " +curso+ " ,a carga horaria é de " +cargahora+" horas</p>"); 
//questao 4 ---------------------------------------------------------------------------------
let saldo=100;
let deposito=50;
let total=saldo+deposito;

console.log("tenho um saldo de: " +saldo+" e farei um deposito de "+deposito+ " agora o total é: "+total)
//questao 5 ---------------------------------------------------------------------------------
let nota2=8;
let nota1=10;
let media=(nota1+nota2)/2;

document.write("<p> tirei "+nota1+ " e "+nota2+ " ent minha media sera de: "+media+"</p>");
//questao 6-----------------------------------------------------------------------------------
let animal="gabriel";
let comida="xebiu";
let lugar="no sapatinho";
 
alert("O "+animal+" comeu "+comida+ " no "+lugar);
//questao 7 -----------------------------------------------------------------------------------
let n1=100;
let n2=130;
let soma=n1+n2;
console.log("a soma dos numeros: "+n1+ " e "+n2+ " é igual á: "+soma);
//questao 8 -----------------------------------------------------------------------------------
let estoqueinicial=10;
let produtosvendidos=5;

let estoquefinal=estoqueinicial-produtosvendidos;
document.write("<p> no tinhamos um estoque de "+estoqueinicial+ " e vendemos " +produtosvendidos+ " produtos, agora nosso estoque é de "+estoquefinal);
//questao 9 -----------------------------------------------------------------------------------
let precoproduto=500;
let quantidade=4;

let totalcompra=precoproduto*quantidade;

alert("o preço do produto era de "+precoproduto+"  e compramos "+quantidade+" unidades, oque deu um total de : "+totalcompra);
//questao 10 ----------------------------------------------------------------------------------
let numero1=50;
let numero2=100;

let adicao=numero1+numero2;
let subtracao=numero1-numero2;
let multiplicacao=numero1*numero2;
let divisao=numero1/numero2;
let resto=numero1%numero2;

document.write("<p> a soma dos numeros"+numero1+" e "+numero2+" é "+adicao);
document.write("<p> a subtracao dos numeros"+numero1+" e "+numero2+" é "+subtracao);
document.write("<p> a multiplicação dos numeros"+numero1+" e "+numero2+" é "+multiplicacao);
document.write("<p> a divisao dos numeros"+numero1+" e "+numero2+" é "+divisao);
document.write("<p> o resto da divisao dos numeros"+numero1+" e "+numero2+" é "+resto);