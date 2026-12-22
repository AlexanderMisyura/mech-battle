import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { EvaShell } from '@/components/evangelion/shell.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EvaShell theme="original">
      <App />
    </EvaShell>
  </StrictMode>,
);
