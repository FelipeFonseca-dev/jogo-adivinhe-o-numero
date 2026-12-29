/* let numeroSecreto = 1 + Math.floor(Math.random()*10);
let palpite = 0;
let tentativas = 0;

for (; palpite !== numeroSecreto; tentativas++) {
    if (palpite < numeroSecreto) {
        palpite++;
    } else {
        palpite--;
    }
}

console.log(`secreto ${numeroSecreto}, tentativas ${tentativas}`); */

let caixa = document.getElementById("palpite");
let botao = document.getElementById("botao")
let resposta = document.getElementById("resposta");
let novamente = document.getElementById("deNovo")
let numeroSecreto =  1+Math.floor(Math.random()*10);
let tentativas = 0;

botao.addEventListener("click", function() {
    let palpite = Number(caixa.value);
    tentativas++;
    
    if(palpite === numeroSecreto) {
        resposta.textContent = `Voce acertou em ${tentativas} tentativa(s)`;
        botao.disabled = true;
    } else if(palpite < numeroSecreto) {
        resposta.textContent = "Seu palpite é menor que o numero secreto";
    } else {
        resposta.textContent = "Seu palpite é maior que o numero secreto";
    }
});

novamente.addEventListener("click", function(){
    botao.disabled = false;
    tentativas = 0;
    numeroSecreto = 1+Math.floor(Math.random()*10);
    caixa.value = "";
    resposta.textContent = ""
})