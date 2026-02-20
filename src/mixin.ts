
// MIXIN ELE PERMITE QUE UMA CLASSE HERDE AS CARACTERISTICAS DE OUTRA CLASSE E AINDA ADICIONAR NOVAS CARACTERISTICAS

 import { applyMixins } from './mixin/applyMixin.js';

class Automovel{
  ligar(): void{
    console.log("Carro ligado");
  }

  desligar(): void{
    console.log("Carro desligado");
  }
}
 class Especificacao{
   descricao: string;
   marca: string

   constructor(marca: string, descricao: string){
     this.descricao = descricao;
     this.marca = marca;
   }
 }

 class Carro{
   nome: string;
   constructor(nome: string){
     this.nome = nome;
   }
 }

 class imovel{
  nome: string;

  constructor(nome: string){
    this.nome = nome;
  }
 }

  // O MIXIN AJUDA A HERDAR DIVERSAS CARACTERISTICAS DE DIVERSAS CLASSES EM UMA UNICA CLASSE OU INTERFACES

 interface Carro extends Automovel, Especificacao, imovel{ }
  applyMixins(Carro, [Automovel, Especificacao]);

  const gol = new Carro("Gol");

  gol.ligar();

  gol.descricao = "Carro de 4 portas";
  gol.marca = "volkswagen";

  console.log(gol);