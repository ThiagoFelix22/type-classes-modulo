class Pessoa {
    id = "123";
    nome;
    sobrenome;
    constructor(nome, sobrenome) {
        this.nome = nome;
        this.sobrenome = sobrenome;
    }
    mostrarId() {
        console.log(`O ID SEM MUDANÇAS: `, this.id);
    }
}
const pessoa1 = new Pessoa("jose", "silva");
pessoa1.mostrarId();
export {};
//  console.log(pessoa1.id);
//# sourceMappingURL=readonly.js.map