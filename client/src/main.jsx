import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { TripProvider } from './context/TripContext';
import './index.css';

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // Ne jamais interrompre une journée en cours : le trajet est uniquement en mémoire.
  let interacted = false;
  const markInteracted = () => { interacted = true; };
  for (const event of ['pointerdown', 'keydown', 'input']) {
    window.addEventListener(event, markInteracted, { passive: true, once: true });
  }
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then((registration) => {
      const checkForUpdates = async () => {
        if (document.visibilityState !== 'visible' || !navigator.onLine) return;
        registration.update().catch(() => {});
        try {
          const response = await fetch('/version.json', { cache: 'no-store' });
          if (!response.ok) return;
          const { version } = await response.json();
          if (version && version !== __APP_VERSION__ && !interacted) window.location.reload();
        } catch { /* La version actuelle reste utilisable si le réseau est indisponible. */ }
      };
      document.addEventListener('visibilitychange', checkForUpdates);
      window.setInterval(checkForUpdates, 60000);
      checkForUpdates();
    }).catch(() => {});
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TripProvider>
          <App />
        </TripProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
