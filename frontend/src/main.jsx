import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'devicon/devicon.min.css';
import '@tokens/base/globals.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
