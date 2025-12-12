import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Container, Typography, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Button, 
  IconButton, Alert, CircularProgress, Box, Chip 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

import { transacaoService } from '../../services/transacao.service';
import { type Transacao, TipoTransacao } from '../../types';

export const TransacoesLista = () => {
  const navigate = useNavigate();
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const carregarTransacoes = async () => {
    setLoading(true);
    try {
      const dados = await transacaoService.listarTodas();
      setTransacoes(dados);
    } catch (error) {
      console.error(error);
      setErro('Erro ao carregar transações.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarTransacoes();
  }, []);

  const handleDelete = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta transação?')) {
      try {
        await transacaoService.deletar(id);
        setSucesso('Transação excluída com sucesso!');
        carregarTransacoes();
        setTimeout(() => setSucesso(''), 3000);
      } catch (error) {
        console.error(error);
        setErro('Erro ao excluir transação.');
      }
    }
  };

  // Helpers de formatação
  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
  };

  const formatarData = (dataIso: string) => {
    return new Date(dataIso).toLocaleDateString('pt-BR');
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" color="primary" fontWeight="bold">
          Transações
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/transacoes/cadastrar')}>
          Nova Transação
        </Button>
      </Box>

      {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}
      {sucesso && <Alert severity="success" sx={{ mb: 2 }}>{sucesso}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}><CircularProgress /></Box>
      ) : (
        <TableContainer component={Paper} elevation={3}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Data</strong></TableCell>
                <TableCell><strong>Descrição</strong></TableCell>
                <TableCell><strong>Pessoa</strong></TableCell>
                <TableCell><strong>Categoria</strong></TableCell>
                <TableCell align="center"><strong>Tipo</strong></TableCell>
                <TableCell align="right"><strong>Valor</strong></TableCell>
                <TableCell align="center"><strong>Ações</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {transacoes.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">Nenhuma transação registrada.</TableCell>
                </TableRow>
              ) : (
                transacoes.map((t) => (
                  <TableRow key={t.id} hover>
                    <TableCell>{formatarData(t.dataCriacao)}</TableCell>
                    <TableCell>{t.descricao}</TableCell>
                    {/* Exibe nome da pessoa e categoria se vierem populados do back */}
                    <TableCell>{t.pessoa?.nome || '-'}</TableCell>
                    <TableCell>{t.categoria?.descricao || '-'}</TableCell>
                    
                    <TableCell align="center">
                      {t.tipo === TipoTransacao.Receita ? (
                        <Chip label="Receita" color="success" size="small" variant="outlined" />
                      ) : (
                        <Chip label="Despesa" color="error" size="small" variant="outlined" />
                      )}
                    </TableCell>

                    <TableCell align="right" sx={{ 
                      fontWeight: 'bold', 
                      color: t.tipo === TipoTransacao.Receita ? 'green' : 'red' 
                    }}>
                      {formatarMoeda(t.valor)}
                    </TableCell>

                    <TableCell align="center">
                      <IconButton color="error" size="small" onClick={() => handleDelete(t.id)}>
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