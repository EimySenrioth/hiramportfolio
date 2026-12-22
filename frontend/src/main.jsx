import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@tokens/base/globals.css';
import App from './App.jsx';

// Recarga única si un despliegue nuevo invalidó chunks diferidos en una pestaña abierta
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  const reloadKey = 'vite:preloadError:reloaded';
  if (!sessionStorage.getItem(reloadKey)) {
    sessionStorage.setItem(reloadKey, '1');
    window.location.reload();
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
