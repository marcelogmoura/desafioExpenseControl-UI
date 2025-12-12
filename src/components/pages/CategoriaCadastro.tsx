import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { 
  Container, TextField, Button, Typography, Box, Paper, 
  CircularProgress, Alert, MenuItem 
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { categoriaService, type CreateCategoriaDto } from '../../services/categoria.service';
import { FinalidadeCategoria } from '../../types';


export const CategoriaCadastro = () => {
  const navigate = useNavigate();
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CreateCategoriaDto>();

  const onSubmit = async (data: CreateCategoriaDto) => {
    setLoading(true);
    setErro('');
    
    // Converte para número (o select HTML retorna string)
    const payload = {
        ...data,
        finalidade: Number(data.finalidade)
    };

    try {
      await categoriaService.criar(payload);
      navigate('/categorias');
    } catch (error) {
      console.error(error);
      setErro('Erro ao cadastrar categoria.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/categorias')} sx={{ mr: 2 }}>
            Voltar
          </Button>
          <Typography variant="h5" component="h1" fontWeight="bold">
            Nova Categoria
          </Typography>
        </Box>

        {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}

        <form onSubmit={handleSubmit(onSubmit)}>
          
          <TextField
            label="Descrição"
            fullWidth
            margin="normal"
            {...register('descricao', { required: 'A descrição é obrigatória.' })}
            error={!!errors.descricao}
            helperText={errors.descricao?.message}
          />

          <TextField
            select
            label="Finalidade"
            fullWidth
            margin="normal"
            defaultValue=""
            inputProps={register('finalidade', { required: 'Selecione a finalidade.' })}
            error={!!errors.finalidade}
            helperText={errors.finalidade?.message}
          >
            <MenuItem value={FinalidadeCategoria.Receita}>Receita</MenuItem>
            <MenuItem value={FinalidadeCategoria.Despesa}>Despesa</MenuItem>

          </TextField>

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth 
            size="large"
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
            disabled={loading}
            sx={{ mt: 3 }}
          >
            {loading ? 'Salvando...' : 'Cadastrar'}
          </Button>

        </form>
      </Paper>
    </Container>
  );
};