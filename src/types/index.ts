// --- ENUMS (Espelho do C#) ---
export enum TipoTransacao {
    Receita = 0,
    Despesa = 1
}

export enum FinalidadeCategoria {
    Receita = 0,
    Despesa = 1,
    Ambas = 2
}

// --- INTERFACES (Models) ---

export interface Categoria {
    id: number;
    descricao: string;
    finalidade: FinalidadeCategoria;
}

export interface Pessoa {
    id: number;
    nome: string;
    idade: number;
}

// Objeto para o relatório de totais
export interface PessoaTotais {
    id: number;
    nome: string;
    totalReceitas: number;
    totalDespesas: number;
    saldo: number;
}

export interface Transacao {
    id: number;
    descricao: string;
    valor: number;
    tipo: TipoTransacao;
    dataCriacao: string;
    pessoaId: number;
    categoriaId: number;
    // Opcionais para quando vier populado (Include EF Core)
    pessoa?: Pessoa;
    categoria?: Categoria;
}

// DTO para criar uma pessoa 
export interface CreatePessoaDto {
    nome: string;
    idade: number;
}

// DTOs de Criação (para formulários)
export interface CreateTransacaoDto {
    descricao: string;
    valor: number;
    tipo: TipoTransacao;
    pessoaId: number;
    categoriaId: number;
}