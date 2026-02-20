// MIXIN ELE PERMITE QUE UMA CLASSE HERDE AS CARACTERISTICAS DE OUTRA CLASSE E AINDA ADICIONAR NOVAS CARACTERISTICAS
import { applyMixins } from './mixin/applyMixin.js';
class Automovel {
    ligar() {
        console.log("Carro ligado");
    }
    desligar() {
        console.log("Carro desligado");
    }
}
class Especificacao {
    descricao;
    marca;
    constructor(marca, descricao) {
        this.descricao = descricao;
        this.marca = marca;
    }
}
class Carro {
    nome;
    constructor(nome) {
        this.nome = nome;
    }
}
class imovel {
    nome;
    constructor(nome) {
        this.nome = nome;
    }
}
applyMixins(Carro, [Automovel, Especificacao]);
const gol = new Carro("Gol");
gol.ligar();
gol.descricao = "Carro de 4 portas";
gol.marca = "volkswagen";
console.log(gol);
//# sourceMappingURL=mixin.js.map