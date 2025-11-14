export abstract class Produto {

    private _id: number;
    private _nome: string;
    private _modelo: string;
    private _valor: number;
    private _tipo: string;

     constructor(id: number, nome: string, modelo: string, valor: number,tipo: string) {
        this._id = id;
        this._nome = nome;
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


    public get nome() {
        return this._nome;
    }
    public set nome(nome: string) {
        this._nome = nome;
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
        let tipo: string = "";
        switch (this._tipo) {
            case 1:
                tipo = "Notebook corporativo";
                break;
            case 2:
                tipo = "Notebook Gamer";
                break;
        }

        console.log("\n\n*****************************************************");
        console.log("Informações do produto:");
        console.log("*****************************************************");
        console.log("ID do produto: " + this._id);
        console.log("Nome do produto: " + this._nome);
        console.log("Tipo de notebook: " + tipo);
        console.log("Modelo: " + this._modelo);
        console.log("Valor do produto: " + this._valor.toFixed(2));

    }
}