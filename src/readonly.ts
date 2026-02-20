

 class Pessoa{
  readonly id: string = "123";
   nome: string
   sobrenome: string

   constructor(nome: string, sobrenome: string){
    this.nome = nome
    this.sobrenome = sobrenome
   }

    mostrarId(){
     console.log(`O ID SEM MUDANÇAS: `, this.id);
   }
 }

 
 const pessoa1 = new Pessoa("jose", "silva")
  pessoa1.mostrarId();
//  console.log(pessoa1.id);


