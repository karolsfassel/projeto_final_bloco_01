import { Produto} from "./Produto";

export class NotebookCorporativo extends Produto{
   private _videoDedicado: boolean;

     constructor(id: number, modelo: string, valor: number, tipo: string) {
    super(id, modelo, valor, tipo);
    this._videoDedicado= false;
}


  public visualizar(): void {
        super.visualizar();
        if (this._videoDedicado === true) {
            console.log("Vídeo dedicado: Sim");
        } else {
            console.log("Vídeo dedicado: Não");
        }
    } 
}