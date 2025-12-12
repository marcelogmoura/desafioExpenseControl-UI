import api from './api';
import type { Pessoa, PessoaTotais, CreatePessoaDto } from '../types';

// O caminho base do controller no .NET
const BASE_URL = '/Pessoa';

export const pessoaService = {
    
  listarTodas: async () => {
    const response = await api.get<Pessoa[]>(BASE_URL);
    return response.data;
  },
  
  listarTotais: async () => {
    const response = await api.get<PessoaTotais[]>(`${BASE_URL}/totais`);
    return response.data;
  },

  obterPorId: async (id: number) => {
    const response = await api.get<Pessoa>(`${BASE_URL}/${id}`);
    return response.data;
  },

  criar: async (pessoa: CreatePessoaDto) => { 
    const response = await api.post<Pessoa>(BASE_URL, pessoa);
    return response.data;
  },
  
  deletar: async (id: number) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.data;
  }
};