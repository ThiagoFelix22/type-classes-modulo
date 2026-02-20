

interface novoProduto<V extends number>{
  nome: string;
  preco: V;
  formatar(valor: V): string;
}


// COM TYPEALIAS EXTENDS NOVOPRODUTO SAO IGUAIS A INTERFACE
// type novoProduto <V extends number> ={
//   nome: string;
//   preco: V;
// } 

const arroz: novoProduto <number> = {
  nome: "Arroz",
  preco: 2000,
  formatar(valor: number ): string {
    
   let valorFormatado = valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    return `R$ ${valorFormatado}`

  }
}

console.log(arroz);

console.log(arroz.formatar(2000));