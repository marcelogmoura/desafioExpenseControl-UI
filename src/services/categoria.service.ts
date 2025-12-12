import api from './api';
import type { Categoria } from '../types';


const BASE_URL = '/Categoria';

export interface CreateCategoriaDto {
    descricao: string;
    finalidade: number; // 0, 1 ou 2
}

export const categoriaService = {
    
  listarTodas: async () => {
    const response = await api.get<Categoria[]>(BASE_URL);
    return response.data;
  },
  
  criar: async (categoria: CreateCategoriaDto) => {
    const response = await api.post<Categoria>(BASE_URL, categoria);
    return response.data;
  },

  deletar: async (id: number) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.data;
  }
};