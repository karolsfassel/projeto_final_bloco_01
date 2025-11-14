import{Produto} from "./Produto";

export class NotebookGamer extends Produto{

    private _videoDedicado: boolean;

    constructor(id: number, nome: string, modelo: string, valor: number,tipo: string){
        super(id,nome,modelo,valor,tipo);
        this._videoDedicado= true;
    }

    public get videoDedicado() {
        return this._videoDedicado;
    }
    public set videoDedicado(videoDedicado: boolean) {
        this._videoDedicado = videoDedicado;
    }


    public visualizar(): void {
    super.visualizar(); 
    console.log("Características Notebook Gamer:");
    console.log("- Vídeo dedicado: Sim (NVIDIA GeForce RTX 4090 16GB)");
    console.log("- Processador: Intel Core i9-13980HX");
    console.log("- Memória RAM: 32GB DDR5");  
  }

  
}