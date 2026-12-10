import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import './index.css';
import App from './App.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { TablePage, CarouselPage } from './pages';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <TablePage /> },
      {
        path: 'carousel',
        element: <CarouselPage />,
      },
    ],
  },
]);

const theme = createTheme({
  typography: {
    fontFamily: 'var(--font-body)',
    h1: { fontFamily: 'var(--font-heading)', fontWeight: 500 },
    h2: { fontFamily: 'var(--font-heading)', fontWeight: 500 },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
