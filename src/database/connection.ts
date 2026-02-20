

 type Connection = {
  ip: string,
  nome: string,
 }

  export function connection(info: Connection): boolean{
  console.log("CONEXAO REALIZADA COM SUCESSO: ", info.ip)
  return true;
 }

 export function disconnect(){
  console.log(" DESCONECTADO COM SUCESSO");
 }