// COM TYPEALIAS EXTENDS NOVOPRODUTO SAO IGUAIS A INTERFACE
// type novoProduto <V extends number> ={
//   nome: string;
//   preco: V;
// } 
const arroz = {
    nome: "Arroz",
    preco: 2000,
    formatar(valor) {
        let valorFormatado = valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
        return `R$ ${valorFormatado}`;
    }
};
console.log(arroz);
console.log(arroz.formatar(2000));
export {};
//# sourceMappingURL=interface.js.map