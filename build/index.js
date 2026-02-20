// OQUE SIGNIFICA MODULO EM TYPESCRIPT ELE SIGNIFICA QUE EU POSSO IMPORTAR OUTRAS CLASSES OU INTERFACES EM OUTRAS CLASSES OU ARQUIVOS PENSA ASSIM: 
// O MODULO SIGNIFICA QUE EU POSSO IMPORTAR OUTRAS CLASSES OU INTERFACES EM OUTRAS CLASSES OU ARQUIVOS
import { connection, disconnect } from './database/connection.js';
import aplicativo from './database/aplicativo.js';
'./database/aplicativo.js';
function acessaSistema() {
    connection({ ip: "127.0.0.1", nome: "localhost" });
}
//  acessaSistema();
//  disconnect();
aplicativo();
//# sourceMappingURL=index.js.map