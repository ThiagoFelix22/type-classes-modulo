// GET SET SAO UMA CARACTERISTICA QUE PERMITE QUE UMA CLASSE HERDE AS CARACTERISTICAS DE OUTRA CLASSE
class Jogo {
    servidor;
    id;
    constructor(servidor, id) {
        this.servidor = servidor;
        this.id = id;
    }
    // GET ELE VAI FUNCIONAR SEMPRE QUE EU QUISER PEGAR O VALOR DO ATRIBUTO MESMO ESTANDO EM PROTECTED, PRIVATE OU PUBLIC POSSO ACESSA ELE FORA DA CLASSE
    get servidor1() {
        console.log("DANDO GET");
        return this.servidor;
    }
    //  SET ELE VAI FUNCIONAR SEMPRE QUE EU QUISER ALTERAR O VALOR DO ATRIBUTO MESMO ESTANDO EM PROTECTED, PRIVATE OU PUBLIC POSSO ACESSA ELE FORA DA CLASSE
    set servidor1(novoServidor) {
        if (novoServidor === "192.168.1.1") {
            throw new Error("Nao pode ser 192.168.1.1");
            this.servidor = novoServidor;
        }
    }
}
const GTA5 = new Jogo("192.168.1.1", "237.84.2.89");
try {
    GTA5.servidor1 = "192.168.1.1";
}
catch (e) {
    console.log("ERROR: ", e.message);
}
console.log(GTA5);
console.log(GTA5.servidor1);
export {};
//# sourceMappingURL=getset.js.map