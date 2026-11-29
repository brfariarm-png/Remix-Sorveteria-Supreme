import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary, { logClientError } from './components/ErrorBoundary.tsx';
import './index.css';

if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    logClientError(event.error || event.message, 'window-onerror').catch(() => {});
  });
  window.addEventListener('unhandledrejection', (event) => {
    logClientError(event.reason || 'Unhandled Promise Rejection', 'unhandled-rejection').catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

