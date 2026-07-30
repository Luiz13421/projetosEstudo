class heroi {
    constructor(nome, idade, tipo, arma) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
        this.arma = arma;
    }
}

let mago = new heroi("Gandalf", 76, "mago")
let guerreiro = new heroi("Conan", 30, "guerreiro")
let monge = new heroi("Bruce Lee", 32, "monge")
let ninja = new heroi("Hattori Hanzo", 28, "ninja")

function atacar(heroi) {
        for (let i = 0; i < heroi.length; i++) {
        let arma
        if (heroi[i].tipo === "mago"){
            arma = "magia"
        }else if (heroi[i].tipo === "guerreiro"){
          arma = "espada"
        }else if (heroi[i].tipo === "monge"){
          arma = "artes marciais"
        }else if (heroi[i].tipo === "ninja"){
          arma = "shuriken"
        }
        console.log(`${heroi[i].tipo} atacou usando ${arma}`)

    }

}

atacar([mago, guerreiro, monge, ninja])