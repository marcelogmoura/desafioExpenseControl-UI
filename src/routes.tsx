import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import { Home } from './components/pages/Home';
import { PessoasLista } from './components/pages/PessoasLista';
import { CategoriasLista } from './components/pages/CategoriasLista';
import { TransacoesLista } from './components/pages/TransacoesLista';
import { PessoaCadastro } from './components/pages/PessoaCadastro';
import { CategoriaCadastro } from './components/pages/CategoriaCadastro';
import { TransacaoCadastro } from './components/pages/TransacaoCadastro';


export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,  
    children: [
      { path: "/", element: <Home /> },
      { path: "pessoas", element: <PessoasLista /> },
      { path: "pessoas/cadastrar", element: <PessoaCadastro /> },
      { path: "categorias", element: <CategoriasLista /> },     
      { path: "transacoes", element: <TransacoesLista /> },      
      { path: "categorias/cadastrar", element: <CategoriaCadastro /> },
      { path: "transacoes/cadastrar", element: <TransacaoCadastro /> },
      
    
    ]
  }
]);