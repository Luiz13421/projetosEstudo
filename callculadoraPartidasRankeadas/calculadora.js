// definir variaveis 
let vitorias
let derrotas

let saldoVitorias = vitorias - derrotas

calcularSaldoVitorias(2, 3) // Chamando a função calcularSaldoVitorias e passando os argumentos. A função calcularSaldoVitorias vai retornar o saldo de vitórias, que é a diferença entre vitórias e derrotas.

function calcularSaldoVitorias(vitorias, derrotas){
    saldoVitorias = vitorias - derrotas
    return saldoVitorias
}

console.log("O saldo de vitórias é: " + saldoVitorias) // Imprimindo o saldo de vitórias no console.

if(saldoVitorias <=10){
    console.log("O jogador está no nível Ferro")
}else if (saldoVitorias >=11 && saldoVitorias <= 20) {
    console.log("O jogador está no nível Bronze")
}