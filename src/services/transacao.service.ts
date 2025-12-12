import api from './api';
import type { Transacao, CreateTransacaoDto } from '../types';

const BASE_URL = '/Transacao';

export const transacaoService = {
    
  listarTodas: async () => {
    const response = await api.get<Transacao[]>(BASE_URL);
    return response.data;
  },
  
  criar: async (transacao: CreateTransacaoDto) => {
    const response = await api.post<Transacao>(BASE_URL, transacao);
    return response.data;
  },

  deletar: async (id: number) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.data;
  }
};