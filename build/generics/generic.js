// Generics permite criar estruturas que serão adaptaveis para varios tipos de dados.(AJUDANDO A REAPROVEITAR MELHOR NOSSO CODIGO E DEIXA MAIS FLEXIVEL NOSSO CODIGO)
// PODEMOS USAR GENERICS:
//  FUNCOES| CLASSES| INTERFACE| TYPEALIAS
// NAS FUNÇOES COMEÇAMOS A USA O GENERIC <T> QUE SIGNIFICA QUALQUER TIPO DE DADO
// ALGUNS CASOS DE USO DO GENERIC:
//  S => STATE; QUE SIGNIFICA QUALQUER TIPO DE DADO
//  T => TYPE; QUE SIGNIFCA QUALQUER TIPO DE DADO
//  K => KEY; QUE SIGNIFICA QUALQUER TIPO DE DADO
//  V => VALUE; QUE SIGNIFICA QUALQUER TIPO DE DADO
//  E => ELEMENT; QUE SIGNIFICA QUALQUER TIPO DE DADO
function repositorio() {
    let dados;
    function getDados() {
        return dados;
    }
    function setDados(novodado) {
        dados = novodado;
    }
    return { getDados, setDados };
}
;
const repo1 = repositorio();
repo1.setDados(10);
repo1.setDados("102");
console.log(repo1.getDados());
export {};
// RESUMINDO SOBRE GENERIC SIGNIFICA QUE PODEMOS USAR QUALQUER TIPO DE DADO EM UMA FUNCAO
//# sourceMappingURL=generic.js.map