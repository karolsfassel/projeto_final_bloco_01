export abstract class Produto {

    private _id: number;    
    private _modelo: string;
    private _valor: number;
    private _tipo: string;

     constructor(id: number, modelo: string, valor: number,tipo: string) {
        this._id = id;       
        this._modelo = modelo;
        this._valor = valor; 
        this._tipo = tipo;  
     } 
     
     
    public get id() {
        return this._id;
    }
    public set id(id: number) {
        this._id = id;
    }


      public get modelo() {
        return this._modelo;
    }
    public set modelo(modelo: string) {
        this._modelo = modelo;
    }


      public get valor() {
        return this._valor;
    }
    public set valor(valor: number) {
        this._valor = valor;
    }

    
    public get tipo() {
        return this._tipo;
    }
    public set tipo(tipo: string) {
        this._tipo = tipo;
    }


    public visualizar(): void {
    console.log("\n\n*****************************************************");
    console.log("Informações do produto:");
    console.log("*****************************************************");
    console.log("ID do produto: " + this._id);
    console.log("Tipo de notebook: " + this._tipo);
    console.log("Modelo: " + this._modelo);
    console.log("Valor do produto: R$" + this._valor.toFixed(2));
}

}
