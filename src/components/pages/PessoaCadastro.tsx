import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { 
  Container, TextField, Button, Typography, Box, Paper, 
  CircularProgress, Alert 
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { pessoaService } from '../../services/pessoa.service';
import type { CreatePessoaDto } from '../../types';

export const PessoaCadastro = () => {
  const navigate = useNavigate();
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<CreatePessoaDto>();

  const onSubmit = async (data: CreatePessoaDto) => {
    setLoading(true);
    setErro('');
    
    try {
      await pessoaService.criar(data);
      navigate('/pessoas'); // Volta para a lista após criar
    } catch (error) {
      console.error(error);
      setErro('Erro ao cadastrar pessoa.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/pessoas')} sx={{ mr: 2 }}>
            Voltar
          </Button>
          <Typography variant="h5" component="h1" fontWeight="bold">
            Nova Pessoa
          </Typography>
        </Box>

        {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}

        <form onSubmit={handleSubmit(onSubmit)}>
          
          <TextField
            label="Nome Completo"
            fullWidth
            margin="normal"
            {...register('nome', { 
              required: 'O nome é obrigatório.',
              minLength: { value: 3, message: 'Mínimo de 3 caracteres.' }
            })}
            error={!!errors.nome}
            helperText={errors.nome?.message}
          />

          <TextField
            label="Idade"
            type="number"
            fullWidth
            margin="normal"
            {...register('idade', { 
              required: 'A idade é obrigatória.',
              min: { value: 0, message: 'Idade inválida.' },
              valueAsNumber: true // Garante que o valor vá como number para o JSON
            })}
            error={!!errors.idade}
            helperText={errors.idade?.message}
          />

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