import { Produto } from "../model/Produto";
import {ProdutoRepository} from "../repository/ProdutoRepository";
import { NotebookCorporativo } from "../model/NotebookCorporativo";
import { NotebookGamer } from "../model/NotebookGamer";


export class ProdutoController implements ProdutoRepository{


    private listaNotebooks: Array<Produto> = new Array<Produto>();
     id:number = 0;


    procurarPorId(id: number): void {
    let buscaProduto = this.buscarNoArray(id);

    if (buscaProduto != null) {
        buscaProduto.visualizar();
    } else {
        console.log(`\nO produto com ID: ${id} não foi encontrado`);
    }
}



    cadastrar(modelo: string, valor: number, tipo: number): void {
        this.id++; 

        let notebook: Produto;

        if (tipo === 1) {
           notebook = new NotebookCorporativo(this.id, modelo, valor, "Notebook Corporativo");

        } else if (tipo === 2) {
            notebook = new NotebookGamer(this.id, modelo, valor, "Notebook Gamer");
        } else {
            console.log("Tipo inválido!");
            return;
        }

        this.listaNotebooks.push(notebook);
        console.log("Notebook cadastrado com sucesso!");
    }



    listarTodos(): void {
        try {
            if (this.listaNotebooks.length === 0) {
                throw new Error("Nenhum produto cadastrado.");
            }

            for (let i = 0; i < this.listaNotebooks.length; i++) {
                this.listaNotebooks[i]!.visualizar();
            }
        } catch (erro) {
            console.log("Erro: " + (erro as Error).message);
        }
    }



      atualizar(produto: Produto): void {
       let buscaProduto = this.buscarNoArray(produto.id);

       if(buscaProduto != null){
        this.listaNotebooks[this.listaNotebooks.indexOf(buscaProduto)] = produto;
        console.clear();
        console.log("\nO produto de ID: "+ produto.id+ " foi atualizado com sucesso!");
        }else{
            console.clear();
            console.log("\nO produto de ID: " + produto.id +
                " não foi encontrado!");
        }

    }



     deletar(id: number): void {
        let buscaProduto = this.buscarNoArray(id);

            if(buscaProduto != null){
                this.listaNotebooks.splice(this.listaNotebooks.indexOf(buscaProduto),1);
                console.clear();
                console.log("\nO produto de ID: "+ id + " foi apagado com sucesso!");
            }else{
                console.clear();
                console.log("\nO produto de ID: "+ id + " não foi encontrado!");
            }
        }         


   public buscarNoArray(id:number): Produto | null{
    for(let produto of this.listaNotebooks){
        if(produto.id === id){
            return produto;
        }
    }
    return null;
   }    
}