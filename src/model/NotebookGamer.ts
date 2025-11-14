import{Produto} from "./Produto";

export class NotebookGamer extends Produto{

    private _videoDedicado: boolean;

    

    constructor(id: number, modelo: string, valor: number,tipo: string){
        super(id,modelo,valor,tipo);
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

        if (this._videoDedicado === true) {
            console.log("Vídeo dedicado: Sim");
        } else {
            console.log("Vídeo dedicado: Não");
        }
    }  
}