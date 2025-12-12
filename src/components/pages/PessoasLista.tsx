import { useEffect, useState } from 'react';
import {
  Container, Typography, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Button,
  IconButton, Alert, CircularProgress, Box
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';


import { pessoaService } from '../../services/pessoa.service';
import type { PessoaTotais } from '../../types';

export const PessoasLista = () => {
  const [pessoas, setPessoas] = useState<PessoaTotais[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const navigate = useNavigate();

  // Função para carregar os dados
  const carregarPessoas = async () => {
    setLoading(true);
    try {
      const dados = await pessoaService.listarTotais();
      setPessoas(dados);
    } catch (error) {
      setErro('Erro ao carregar a lista de pessoas.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Carrega ao abrir a tela
  useEffect(() => {
    carregarPessoas();
  }, []);

  // Função de Excluir
  const handleDelete = async (id: number, nome: string) => {
    if (confirm(`Tem certeza que deseja excluir ${nome}? Todas as transações dele serão apagadas!`)) {
      try {
        await pessoaService.deletar(id);
        setSucesso(`Pessoa ${nome} excluída com sucesso!`);
        // Recarrega a lista
        carregarPessoas();
        // Limpa a mensagem de sucesso depois de 3 segundos
        setTimeout(() => setSucesso(''), 3000);
      } catch {
        setErro('Erro ao excluir pessoa.');
      }
    }
  };

  return (
    <Container maxWidth="lg">

      {/* Cabeçalho */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" color="primary" fontWeight="bold">
          Pessoas
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/pessoas/cadastrar')}
        >
          Nova Pessoa
        </Button>
      </Box>

      {/* Mensagens de Feedback */}
      {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}
      {sucesso && <Alert severity="success" sx={{ mb: 2 }}>{sucesso}</Alert>}

      {/* Loading ou Tabela */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} elevation={3}>
          <Table sx={{ minWidth: 650 }} aria-label="tabela de pessoas">
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Nome</strong></TableCell>
                <TableCell align="right"><strong>Receitas</strong></TableCell>
                <TableCell align="right"><strong>Despesas</strong></TableCell>
                <TableCell align="right"><strong>Saldo</strong></TableCell>
                <TableCell align="center"><strong>Ações</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pessoas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    Nenhuma pessoa cadastrada.
                  </TableCell>
                </TableRow>
              ) : (
                pessoas.map((pessoa) => (
                  <TableRow key={pessoa.id} hover>
                    <TableCell>{pessoa.id}</TableCell>
                    <TableCell>{pessoa.nome}</TableCell>

                    {/* Formatação de Moeda R$ */}
                    <TableCell align="right" sx={{ color: 'green' }}>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pessoa.totalReceitas)}
                    </TableCell>

                    <TableCell align="right" sx={{ color: 'red' }}>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pessoa.totalDespesas)}
                    </TableCell>

                    <TableCell align="right" sx={{ fontWeight: 'bold', color: pessoa.saldo >= 0 ? 'blue' : 'red' }}>
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pessoa.saldo)}
                    </TableCell>

                    <TableCell align="center">
               
                      <IconButton
                        color="error"
                        aria-label="excluir"
                        size="small"
                        onClick={() => handleDelete(pessoa.id, pessoa.nome)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};