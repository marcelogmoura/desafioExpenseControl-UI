import { AppBar, Toolbar, Box, Container, Typography } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';

// Estilos dos links
const linkStyle = { 
  color: '#333', 
  textDecoration: 'none', 
  marginRight: '20px', 
  fontWeight: 500, 
  fontSize: '1rem',
  fontFamily: 'Roboto, sans-serif'
};

export const Navbar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" sx={{ backgroundColor: '#f8f9fa', boxShadow: 1 }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          
          {/* LOGO */}
          <Typography
            variant="h6"
            component="div"
            sx={{ mr: 4, fontWeight: 700, color: '#1976d2', cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            EXPENSE CONTROL
          </Typography>

          {/* MENU - Agora sempre visível */}
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/pessoas" style={linkStyle}>Pessoas</Link>
            <Link to="/categorias" style={linkStyle}>Categorias</Link>
            <Link to="/transacoes" style={linkStyle}>Transações</Link>
            
            <Link to="/transacoes/cadastrar" style={{ ...linkStyle, color: '#1976d2', fontWeight: 'bold' }}>
              [Nova Transação]
            </Link>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
};