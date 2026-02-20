// classe ele amarzena as caracteristicas e as açoes que vai ter nesse objeto que possuir ou seja um conjunto de atributos e metodos
class Loja {
    nome;
    categoria;
    constructor(nome, categoria) {
        this.nome = nome;
        this.categoria = categoria;
    }
    criandoloja() {
        console.log(`Loja: ${this.nome} , Categoria: ${this.categoria}`);
    }
    emitirPedido(mesa, ...pedidos) {
        pedidos.map(pedido => {
            console.log(`Pedido: ${pedido}`);
        });
        return `Pedido na mesa: ${mesa}`;
    }
    mudarStatus(status) {
        if (status === "ATIVO") {
            console.log("Loja ativa");
        }
        else {
            console.log("Loja inativa");
        }
    }
}
const redBurguer = new Loja("RedBurguer", "Hamburguer");
//  const roupas = new Loja("Roupas", "Vestuario")
//  console.log(redBurguer.nome , redBurguer.categoria)
//  console.log(roupas.nome , roupas.categoria)
//  redBurguer.criandoloja()
// const retornoloja = redBurguer.emitirPedido(1, "Hamburguer", "Batata", "coca 2L", "suco")
redBurguer.mudarStatus("INATIVO");
export {};
// console.log(retornoloja)
//# sourceMappingURL=classe.js.map