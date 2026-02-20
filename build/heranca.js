// HERANÇA É UMA CARACTERISTICA QUE PERMITE QUE UMA CLASSE HERDE AS CARACTERISTICAS DE OUTRA CLASSE
//  4 MODIFICADORES:
//  PUBLIC - PODE SER ACESSADO EM QUALQUER LUGAR
//  PRIVATE - PODE SER ACESSADO APENAS DENTRO DA CLASSE
//  PROTECTED - PODE SER ACESSADO APENAS DENTRO DA CLASSE E DENTRO DE CLASSES QUE HERDAM A CLASSE
class Usuario {
    id;
    nome;
    email;
    constructor(id, nome, email) {
        this.nome = nome;
        this.email = email;
        this.id = id;
    }
}
class Admin extends Usuario {
    cargo;
    nivel;
    constructor(id, nome, email, cargo, nivel) {
        super(id, nome, email);
        this.cargo = cargo;
        this.nivel = nivel;
    }
    mudarCargo(cargo) {
        console.log("Cargo mudado com sucesso");
        console.log("Cargo: " + this.id);
        // se adicionamos o PROTECTED no meu mudacargo ele nao vai funcionar porque ele nao vai me da sugestao de mudar o cargo
    }
    acessaAdmin() {
        this.mudarCargo("Admin");
        // eu consigo pega o id no mudarcargo mesmo estando protected pois ele foi herdado da classe pai entao eu consigo ter acesso mesmo ele estando protected e nulo 
    }
}
const usuario1 = new Admin(123, "jose", "jose@jose", "admin", 1);
console.log(usuario1);
usuario1.cargo = "Admin";
//  usuario1.mudarCargo();
usuario1.acessaAdmin();
export {};
//  usuario1.id  esse id e protegido e nao pode ser acessado fora da classe que é herdada por essa classe
//# sourceMappingURL=heranca.js.map