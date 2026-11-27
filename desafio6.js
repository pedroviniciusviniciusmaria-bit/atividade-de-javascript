let iai={
    opa: function(){ //função presente no arquio html para exibir uma mensagem apos o click
        document.body.style.backgroundColor='red';
    }
}
let click2x={
    opa: function(){//função executada ao executar 2 clicks
       document.body.style.backgroundColor='blue';
    }
}
let Mhover={
    opa: function(){//função executada ao executar 2 clicks
       document.body.style.color='green';
    }
}
let Mout={
    opa: function(){//função executada ao executar 2 clicks
       document.body.style.color='black';
    }
}
function mostrartexto(){
    let p = document.getElementById("mensagem");
    p.append(' o mouse moveu ');
}
function limpatexto(){
    document.getElementById("campotexto")
    .value="";
}
function mostrartexto(){
    let nome= document.getElementById("nome").value;
    document.getElementById("mensagem").innerText="nome digitado: "+nome;
}