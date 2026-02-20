

//  O PRIVATE PODE SER ACESSADO APENAS DENTRO DA CLASSE ENTAO ELE NAO PODE SER ACESSADO FORA DA CLASSE


 class Conta{
   private limite: number = 450;

   private aumentarLimite(quantidade: number){
    if(quantidade < 1000){
      this.limite = quantidade;
      console.log(`Limite aumentado para ${this.limite}`);

      // mesmo eu herdando essa classe eu nao consigo acessar o private da minha classe pai
    }else{
      console.log("Limite nao pode ser maior que 1000");
    }

    }
      protected solicitarLimiteApp(quantidade: number){
      return this.aumentarLimite(quantidade);        
      }

       solicitarLimite(estaAutenticado: boolean , quantidade: number): void | boolean{
         if(estaAutenticado){
           this.aumentarLimite(quantidade);
         }else{
           return false;
         }
         
       } 
     
    }

    class BancoAfiliado extends Conta{
      
      limiteconta(){
        return this.solicitarLimiteApp(950);
      }
    }

    const joao = new BancoAfiliado();

    joao.limiteconta();

    console.log(joao)

   const fulano = new Conta();
    // fulano.aumentarLimite(1000); eu nao consigo acessar o private da minha classe pai
    // mas o fulano solicitar limite ele consigo acessar o private da minha classe pai
    // fulano.solicitarLimite(true, 1000); porque no metodo eu coloquei o private eu consigo acessar o private da minha classe pai 
    // fulano.aumentarLimite(1000);
   fulano.solicitarLimite(false, 1000);

   console.log(fulano);
 