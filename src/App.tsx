import { useEffect, useState } from 'react';
import { BrowserRouter, useRoutes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { appRoutes } from './routes';

function AppRoutes() {
  return useRoutes(appRoutes);
}

export default function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter basename="/">
        <AppRoutes />
      </BrowserRouter>
      {mounted && (
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#172531',
              color: '#ffffff',
              border: '1px solid #ffcb93',
            },
          }}
        />
      )}
    </HelmetProvider>
  );
}
