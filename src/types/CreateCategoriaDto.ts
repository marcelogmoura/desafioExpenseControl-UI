import type { TipoTransacao } from ".";

// --- DTOs para CRIAÇÃO (Inputs) ---
export interface CreateTransacaoDto {
    descricao: string;
    valor: number;
    tipo: TipoTransacao;
    pessoaId: number;
    categoriaId: number;
}

export interface CreatePessoaDto {
    nome: string;
    idade: number;
}

export interface CreateCategoriaDto {
    descricao: string;
    finalidade: number; // 0, 1 ou 2 (conforme o Enum no Back-end)
}