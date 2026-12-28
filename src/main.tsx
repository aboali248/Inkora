import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import './styles/index.css';
import { AppProviders } from '@/app/providers/AppProviders';
import { router } from '@/app/router';
import { tryChunkAutoReload } from '@/app/router/lazyWithRetry';

// Automatically recover if Vite preload encounters stale hashed assets after a fresh deployment.
window.addEventListener('vite:preloadError', (event) => {
  if (tryChunkAutoReload()) {
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  </StrictMode>,
);
