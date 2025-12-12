import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Container, Typography, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Button, 
  IconButton, Alert, CircularProgress, Box, Chip 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

import { categoriaService } from '../../services/categoria.service';
import { type Categoria, FinalidadeCategoria } from '../../types';

export const CategoriasLista = () => {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');

  const carregarCategorias = async () => {
    setLoading(true);
    try {
      const dados = await categoriaService.listarTodas();
      setCategorias(dados);
    } catch (error) {
      console.error(error);
      setErro('Erro ao carregar categorias.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarCategorias();
  }, []);

  const handleDelete = async (id: number, descricao: string) => {
    if (confirm(`Deseja excluir a categoria "${descricao}"?`)) {
      try {
        await categoriaService.deletar(id);
        setSucesso('Categoria excluída com sucesso!');
        carregarCategorias();
        setTimeout(() => setSucesso(''), 3000);
      } catch (error) {
        console.error(error);
        setErro('Erro ao excluir categoria (Verifique se ela está em uso).');
      }
    }
  };

  // Helper para mostrar etiqueta colorida baseada no Enum
  const getLabelFinalidade = (tipo: number) => {
    switch (tipo) {
      case FinalidadeCategoria.Receita: return <Chip label="Receita" color="success" size="small" />;
      case FinalidadeCategoria.Despesa: return <Chip label="Despesa" color="error" size="small" />;
      case FinalidadeCategoria.Ambas: return <Chip label="Ambas" color="primary" size="small" />;
      default: return <Chip label="Desconhecido" size="small" />;
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1" color="primary" fontWeight="bold">
          Categorias
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/categorias/cadastrar')}>
          Nova Categoria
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
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Descrição</strong></TableCell>
                <TableCell align="center"><strong>Finalidade</strong></TableCell>
                <TableCell align="center"><strong>Ações</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {categorias.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center">Nenhuma categoria cadastrada.</TableCell>
                </TableRow>
              ) : (
                categorias.map((cat) => (
                  <TableRow key={cat.id} hover>
                    <TableCell>{cat.id}</TableCell>
                    <TableCell>{cat.descricao}</TableCell>
                    <TableCell align="center">{getLabelFinalidade(cat.finalidade)}</TableCell>
                    <TableCell align="center">
                      <IconButton color="error" onClick={() => handleDelete(cat.id, cat.descricao)}>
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