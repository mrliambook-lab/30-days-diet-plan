import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { HealthDataProvider } from './hooks/useHealthData';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HealthDataProvider>
      <App />
    </HealthDataProvider>
  </StrictMode>,
);
