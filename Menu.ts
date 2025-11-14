import readlinesync = require("readline-sync");
import {Produto} from './src/model/Produto';
import{NotebookCorporativo} from './src/model/NotebookCorporativo';
import{NotebookGamer} from './src/model/NotebookGamer';
import{ProdutoController} from './src/controller/ProdutoController';

export function main(){

    let notebooks:ProdutoController = new ProdutoController();

    let opcao,id,valor,tipo:number;

    let modelo:string;
    

    const tiposNotebooks = ['Notebook Corporativo' , 'Notebook Gamer'];

    

while (true) {

    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("          Sistema de Comércio Eletrônico             ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("            1 - Cadastrar Novo Produto               ");  
    console.log("            2 - Listar produto                       ");  
    console.log("            3 - Buscar Produto por Código (ID)       ");
    console.log("            4 - Atualizar Dados de um Produto        ");
    console.log("            5 - Remover Produto do Catálogo          ");
    console.log("            6 - Sair                                 ");
    console.log("*****************************************************");

    console.log("Entre com a opção desejada: ");
    opcao = readlinesync.questionInt("");

     if (opcao == 6) {
            console.log("\nConecte-se ao desempenho que você merece!");
            sobre();
            process.exit(0);
        }

        let i:number;

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar Novo Produto\n\n");

                console.log("Digite o modelo do Notebook: ");
                modelo = readlinesync.question("");

                console.log("Digite o valor do Notebook: ");
                valor = readlinesync.questionFloat("");

                console.log("Digite o Tipo do Notebook: ");
                tipo = readlinesync.keyInSelect(tiposNotebooks, "", { cancel: false }) + 1;

                notebooks.cadastrar(modelo, valor, tipo);
                console.clear();
                readlinesync.question("\nPressione ENTER para voltar ao menu...");
                break;
   
            case 2:
                console.clear();
                console.log("\n\nListar produtos\n\n");
                notebooks.listarTodos();                
                readlinesync.question("\nPressione ENTER para voltar ao menu...");
                console.clear();
                break;


            case 3:
                console.log("\n\nBuscar Produto por Código (ID)\n\n");

                console.log("Digite o ID do produto: ");
                id = readlinesync.questionInt("");     

                console.clear();
                notebooks.procurarPorId(id);
                readlinesync.question("\nPressione ENTER para voltar ao menu...");
                console.clear();
                break;


                
            case 4:
                console.log("\n\nAtualizar dados do Produto\n\n");

                console.log("Digite o ID do produto: ");
                id = readlinesync.questionInt("");

                let produto = notebooks.buscarNoArray(id);

                if (produto != null) {
                    console.log("Digite o novo modelo do Notebook: ");
                    modelo = readlinesync.question("");

                    console.log("Digite o novo valor do Notebook: ");
                    valor = readlinesync.questionFloat("");

                    switch (produto.tipo) {
                        case "Notebook Corporativo":
                            notebooks.atualizar(new NotebookCorporativo(id, modelo, valor, "Notebook Corporativo"));
                            break;

                        case "Notebook Gamer":
                            console.log("Digite se tem vídeo dedicado (sim/não): ");
                            let videoDedicado = readlinesync.question("");
                            notebooks.atualizar(new NotebookGamer(id, modelo, valor, videoDedicado));
                            break;

                        default:
                            console.log("Tipo de notebook inválido.");
                            break;
                    }
                } else {
                    console.log("\nO produto de ID: " + id + " não foi encontrado!");
                }
                readlinesync.question("\nPressione ENTER para voltar ao menu...");
                console.clear();
                break;



            case 5:
                console.log("\n\nRemover Produto do Catálogo\n\n");
                console.log("Digite o ID do produto: ");
                id = readlinesync.questionInt("");
                notebooks.deletar(id);
                break;
            default:
                console.log("\nOpção Inválida!\n");
                break;
        }
    }

}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Sistema de Gestão de Produtos - LojaTech");
    console.log("*****************************************************");
}

main();