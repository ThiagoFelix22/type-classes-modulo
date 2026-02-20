// CLASSE ABSTRATA significa que eu nao consigo instanciar essa classe pois ela nao tem um construtor
class ContaBanco {
}
class PessoaFisica extends ContaBanco {
    abrirConta(dados) {
        console.log("Conta aberta com sucesso");
        console.log(`Nome: ${dados.nome}`);
        return true;
    }
}
class PessoaJuridica extends ContaBanco {
    abrirConta(dados) {
        console.log("Conta aberta com sucesso");
        console.log(`Nome: ${dados.nome}`);
        return true;
    }
}
const joana = new PessoaFisica();
joana.abrirConta({ nome: "Joana", numero: "123", endereco: "Rua 1" });
const Thiago = new PessoaJuridica();
Thiago.abrirConta({ nome: "manuela", numero: "1283", endereco: "Rua 4" });
export {};
//# sourceMappingURL=abstrata.js.map