// exemplos de classes e seus objetos com funções associadas
let aluno = {
    nome:"carlos",
    idade:18,
    curso:"ads"
};
console.log(aluno);
//---------------------------------------
let carro={
    marca:"BMW",
    modelo:"X6",
    velocidade:180,
    acelerar(){
        console.log("acelerando!");
        this.velocidade= this.velocidade+20;
        console.log("Velocidade atual: " + this.velocidade);
    }, 
    frear: function(){
        this.velocidade=0;
        console.log("Carro parado");
    },
    buzina(){
        console.log("Poon! Poon!");
    }
};
alert("vem ca função");
carro.acelerar();
carro.buzina();
carro.frear();

//---------------------------------------------
let produto={
    nome:"PS5",
    preco:5000.00,
    
    exibirproduto: function(){ // ---------- function faz um função que exibe algo ja pronto, como uma frase ou um calculo ------
        console.log("vendemos " + this.nome);
        console.log("pelo preço de: " + this.preco);
    }
}
produto.exibirproduto(); //  ---------- pra exibir coloca-se o nome da variavel e o nome da função ------
//---------------------------------------------------
let celular={
    marca:"xiaomi",
    modelo:"Poco x7 pro",
    cor:"negro",
    bateria:"60%",

    ligar: function(){
        console.log("celular ligado");
    },
    carregar: function(){
        console.log("celular carregando, está com " + this.bateria+20);
    },
    desligar: function(){
        console.log("celular desligado");
    }
}
celular.ligar();

//----------------------------------------------------
let ventilador = {
    marca:"Arno",
    velocidade2:0,
    ligar2: function(){
        this.velocidade2=this.velocidade2+3
        console.log("ventilador ligado, velocidade:"+ this.velocidade2);
    }
}
ventilador.ligar2();
//----------------------------------------------------
let livro = {
    titulo:"Dom Cas.Murro",
    paginas:256,
    exibirdados: function(){
        console.log("O livro " + this.titulo+ ", tem " + this.paginas + " páginas");
    }
}
livro.exibirdados();
//----------------------------------------------------
let banco={
    saldo:1000,
    deposito:200,
    saque:150,
    titular:"Pedro",

    depositar:function(){
        this.saldo=this.saldo+this.deposito;
        console.log("Deposito realizado: R$"+this.deposito);
        console.log("Saldo atual: R$"+this.saldo);
    },
    sacar:function(){
        this.saldo=this.saldo-this.saque;
        console.log("fiz um saque de: R$"+this.saque);
        console.log("Saldo atual: R$"+this.saldo);
    },
    consultarsaldo: function(){
        console.log("Dono da conta: "+this.titular);
        console.log("Saldo disponivel: R$"+this.saldo);
    }
}
banco.depositar();
banco.sacar();
banco.consultarsaldo();