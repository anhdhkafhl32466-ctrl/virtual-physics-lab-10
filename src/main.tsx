import React from 'react';
import ReactDOM from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './index.css';
import App from './App';
import { LabProvider } from './hooks/useProgress';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LabProvider>
      <App />
    </LabProvider>
  </React.StrictMode>
);
