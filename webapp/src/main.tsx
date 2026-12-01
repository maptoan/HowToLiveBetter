import React from 'react';
import ReactDOM from 'react-dom/client';
import { platform } from './core/platform';
import App from './App';
import './styles/theme.css';

// Register Service Worker ONLY on HTTP(S) Web PWA — explicitly guarded off on file:// and Capacitor/Native WebViews
const isHttpProtocol =
  typeof window !== 'undefined' &&
  (window.location?.protocol === 'http:' || window.location?.protocol === 'https:');

if (isHttpProtocol && !platform.isNative && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {
      // Ignore registration failure in dev/unsupported contexts
    });
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
