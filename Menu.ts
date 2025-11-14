import readlinesync = require("readline-sync");
import {Produto} from './src/model/Produto';

export function main(){
    let opcao:number;

    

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

        switch (opcao) {
            case 1:
                console.log("\n\nCadastrar Novo Produto\n\n");

                break;
            case 2:
                console.log("\n\nListar produto\n\n");

                break;
            case 3:
                console.log("\n\nBuscar Produto por Código (ID)\n\n");

                break;
            case 4:
                console.log("\n\nAtualizar Dados de um Produto\n\n");

                break;
            case 5:
                console.log("\n\nRemover Produto do Catálogo\n\n");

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