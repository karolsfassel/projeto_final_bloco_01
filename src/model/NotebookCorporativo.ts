import { Produto} from "./Produto";

export class NotebookCorporativo extends Produto{

     constructor(id: number, nome: string, modelo: string, valor: number,tipo: string){
     super(id,nome,modelo,valor,tipo);
        
    }

    public visualizar(): void {
    super.visualizar(); 
    console.log("Características Notebook Corporativo:");
    console.log("- Vídeo dedicado: Não (GPU integrada Intel Iris Xe)");
    console.log("- Processador: Intel Core i7-1365U");
    console.log("- Memória RAM: 16GB LPDDR5");    
  }

 
}