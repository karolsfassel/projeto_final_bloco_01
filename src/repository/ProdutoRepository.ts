import { Produto } from "../model/Produto";

export interface ProdutoRepository {
    cadastrar(modelo: string, valor: number, tipo: number): void;
    listarTodos(): void;
    procurarPorId(id: number): void;
    buscarNoArray(id: number): Produto | null;
    atualizar(produto: Produto): void;
    deletar(id: number): void;
}
