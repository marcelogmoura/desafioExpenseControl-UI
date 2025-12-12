import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { AxiosError } from 'axios'; // <--- 1. IMPORT NOVO AQUI
import { 
  Container, TextField, Button, Typography, Box, Paper, 
  CircularProgress, Alert, MenuItem, RadioGroup, FormControlLabel, Radio, FormLabel 
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// Imports dos serviços e tipos
import { transacaoService } from '../../services/transacao.service';
import { pessoaService } from '../../services/pessoa.service';
import { categoriaService } from '../../services/categoria.service';
import { type CreateTransacaoDto, TipoTransacao, type Pessoa, type Categoria } from '../../types';

export const TransacaoCadastro = () => {
  const navigate = useNavigate();
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  const { register, handleSubmit, formState: { errors } } = useForm<CreateTransacaoDto>({
    defaultValues: {
      tipo: TipoTransacao.Despesa
    }
  });

  useEffect(() => {
    Promise.all([
      pessoaService.listarTodas(),
      categoriaService.listarTodas()
    ]).then(([listaPessoas, listaCategorias]) => {
      setPessoas(listaPessoas);
      setCategorias(listaCategorias);
    }).catch(err => {
      console.error(err);
      setErro('Erro ao carregar listas de cadastro.');
    });
  }, []);

  const onSubmit = async (data: CreateTransacaoDto) => {
    setLoading(true);
    setErro('');
    
    const payload = {
        ...data,
        valor: Number(data.valor),
        pessoaId: Number(data.pessoaId),
        categoriaId: Number(data.categoriaId),
        tipo: Number(data.tipo)
    };

    try {
      await transacaoService.criar(payload);
      navigate('/transacoes');
    } catch (error) {      
      let msg = 'Erro ao registrar transação.';
            
      if (error instanceof AxiosError) {
      
        msg = error.response?.data?.error || msg;
      }
      
      setErro(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/transacoes')} sx={{ mr: 2 }}>
            Voltar
          </Button>
          <Typography variant="h5" component="h1" fontWeight="bold">
            Nova Transação
          </Typography>
        </Box>

        {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}

        <form onSubmit={handleSubmit(onSubmit)}>
          
          <TextField
            label="Descrição"
            fullWidth
            margin="normal"
            {...register('descricao', { required: 'Descrição é obrigatória.' })}
            error={!!errors.descricao}
            helperText={errors.descricao?.message}
          />

          <TextField
            label="Valor (R$)"
            type="number"
            fullWidth
            margin="normal"
            {...register('valor', { required: 'Valor é obrigatório.', min: 0.01 })}
            error={!!errors.valor}
            helperText={errors.valor?.message}
          />

          <TextField
            select
            label="Pessoa"
            fullWidth
            margin="normal"
            defaultValue=""
            inputProps={register('pessoaId', { required: 'Selecione uma pessoa.' })}
            error={!!errors.pessoaId}
            helperText={errors.pessoaId?.message}
          >
            {pessoas.map((p) => (
              <MenuItem key={p.id} value={p.id}>{p.nome}</MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Categoria"
            fullWidth
            margin="normal"
            defaultValue=""
            inputProps={register('categoriaId', { required: 'Selecione uma categoria.' })}
            error={!!errors.categoriaId}
            helperText={errors.categoriaId?.message}
          >
            {categorias.map((c) => (
              <MenuItem key={c.id} value={c.id}>{c.descricao}</MenuItem>
            ))}
          </TextField>

          <Box sx={{ mt: 2, mb: 1 }}>
            <FormLabel id="tipo-label">Tipo de Transação</FormLabel>
            <RadioGroup
              row
              defaultValue={TipoTransacao.Despesa}
              {...register('tipo')}
            >
              <FormControlLabel 
                value={TipoTransacao.Receita} 
                control={<Radio color="success" />} 
                label="Receita" 
              />
              <FormControlLabel 
                value={TipoTransacao.Despesa} 
                control={<Radio color="error" />} 
                label="Despesa" 
              />
            </RadioGroup>
          </Box>

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth 
            size="large"
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
            disabled={loading}
            sx={{ mt: 3 }}
          >
            {loading ? 'Salvando...' : 'Registrar'}
          </Button>

        </form>
      </Paper>
    </Container>
  );
};