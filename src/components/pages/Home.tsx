import { useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Button, Paper, Grid, Divider } from '@mui/material';
import PaidIcon from '@mui/icons-material/Paid';
import GroupIcon from '@mui/icons-material/Group';
import CategoryIcon from '@mui/icons-material/Category';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 8, textAlign: 'center' }}>
        
        {/* Cabeçalho de Boas-vindas */}
        <Typography variant="h3" component="h1" fontWeight="bold" color="primary" gutterBottom>
          Expense Control
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Seu sistema simples e eficiente para gestão financeira pessoal.
        </Typography>

        {/* Card Principal */}
        <Paper elevation={3} sx={{ p: 4, mt: 4, backgroundColor: '#f8f9fa' }}>
          <Typography variant="h6" gutterBottom>
            Como funciona?
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Este sistema permite controlar entradas e saídas financeiras de diferentes pessoas da família, 
            respeitando regras de negócio inteligentes.
          </Typography>

          <Divider sx={{ my: 3 }} />

          {/* Grid de Funcionalidades */}
          <Grid container spacing={3} justifyContent="center">
            
            <Grid  xs={12} md={4}>
              <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 2, bgcolor: 'white' }}>
                <GroupIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" fontWeight="bold">Pessoas</Typography>
                <Typography variant="body2" color="text.secondary">
                  Cadastre as pessoas. O sistema valida a idade para regras de transação.
                </Typography>
              </Box>
            </Grid>

            <Grid  xs={12} md={4}>
              <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 2, bgcolor: 'white' }}>
                <CategoryIcon color="secondary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" fontWeight="bold">Categorias</Typography>
                <Typography variant="body2" color="text.secondary">
                  Defina tipos de Receitas e Despesas (ex: Salário, Alimentação).
                </Typography>
              </Box>
            </Grid>

            <Grid  xs={12} md={4}>
              <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 2, bgcolor: 'white' }}>
                <PaidIcon color="success" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" fontWeight="bold">Transações</Typography>
                <Typography variant="body2" color="text.secondary">
                  Registre a movimentação financeira com validações automáticas.
                </Typography>
              </Box>
            </Grid>

          </Grid>

          {/* Botão de Ação Principal */}
          <Box sx={{ mt: 5 }}>
            <Button 
              variant="contained" 
              size="large" 
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate('/transacoes')}
            >
              Acessar Transações
            </Button>
          </Box>
        </Paper>

        <Typography variant="caption" display="block" sx={{ mt: 4, color: '#aaa' }}>
          Desenvolvido com .NET 9 + React + Material UI
        </Typography>

      </Box>
    </Container>
  );
};