// definir variaveis 
let vitorias
let derrotas
let nivel
let saldoVitorias = vitorias - derrotas

calcularSaldoVitorias(2, 3) // Chamando a função calcularSaldoVitorias e passando os argumentos. A função calcularSaldoVitorias vai retornar o saldo de vitórias, que é a diferença entre vitórias e derrotas.

function calcularSaldoVitorias(vitorias, derrotas){
    saldoVitorias = vitorias - derrotas
    return saldoVitorias
}

console.log("O saldo de vitórias é: " + saldoVitorias) // Imprimindo o saldo de vitórias no console.

     

for (let i=0; i < 12; i++){
    saldoVitorias +=9
    console.log("O Nível do jogador é: " + nivel + " e o saldo de vitórias é: " + saldoVitorias)
    if(saldoVitorias <=10){
    nivel = "Ferro"
    }else if (saldoVitorias >=11 && saldoVitorias <= 20) {
    nivel = "Bronze"
    }else if (saldoVitorias >=21 && saldoVitorias <= 50) {
    nivel = "Prata"
    }else if (saldoVitorias >=51 && saldoVitorias <= 80) {
    nivel = "Ouro"
    }else if (saldoVitorias >=81 && saldoVitorias <= 90) {
    nivel = "Diamante"
    }else if (saldoVitorias >=91 && saldoVitorias <= 100) {
    nivel = "Lendário"
    }else if (saldoVitorias >=101 ){
    nivel = "Imortal"
    }
}


console.log(`O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`)