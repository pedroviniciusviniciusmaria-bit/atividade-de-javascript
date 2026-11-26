let preco1=40;
let quantidade=3;
let desconto=30;

let total=preco1*quantidade;

let parcela=(total-30)/3;
 console.log(total);
 console.log(total-30);
 console.log(parcela);
 //-------------------------------------------------------------
 function saudacao(){
    console.log("iae galera");

 }
 saudacao();
 function saudacao2(nome){
    console.log("Olá, " + nome);

 }
 saudacao2("Maria");
 saudacao2("Pedro");
 saudacao2("Carlos");
 function verificaridade(idade){
    if(idade>=18){
        return "maior de idade";
    } else {
        return "menor de idade";
    }
 }
 console.log(verificaridade(20));
 console.log(verificaridade(18));
 //-----------------------------------------------------------------
 function calcularmedia(a,b){
        return((a+b)/2);
 }
 let media=calcularmedia(20,10);
 console.log(media)