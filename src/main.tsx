import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { CssBaseline } from '@mui/material';

// Importe fontes do Roboto (Padrão do MUI)
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* CssBaseline é o 'Reset CSS' do Material UI */}
    <CssBaseline />
    <RouterProvider router={router} />
  </React.StrictMode>,
);