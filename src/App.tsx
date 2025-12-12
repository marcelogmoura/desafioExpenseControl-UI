import { Outlet } from 'react-router-dom';
import { Navbar } from './components/shared/Navbar';
import { Container, Box, Typography } from '@mui/material';

function App() {
  return (
    // Box serve como uma div, flex column ajuda a empurrar o footer para baixo
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#faf5fa' }}>
      
      {/* 1. Menu Superior */}
      <Navbar />
      
      {/* 2. Área de Conteúdo (Router Outlet) */}
      <Container sx={{ mt: 4, mb: 4, flex: 1 }}>
        <Outlet />
      </Container>

      {/* 3. Rodapé Simples   */}
      <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: '#121226', color: '#c0c0c0', textAlign: 'center' }}>
        <Typography variant="body2">
          &copy; {new Date().getFullYear()} Expense Control. Todos os direitos reservados.
        </Typography>
      </Box>

    </Box>
  );
}

export default App;