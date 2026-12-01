import { useEffect, useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';

export default function InstallApp() {
  const [prompt, setPrompt] = useState(null);
  const [open, setOpen] = useState(false);
  const [installed, setInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);
  const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  useEffect(() => {
    const onPrompt = (event) => { event.preventDefault(); setPrompt(event); };
    const onInstalled = () => { setPrompt(null); setInstalled(true); setOpen(false); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); };
  }, []);

  const install = async () => {
    if (!prompt) { setOpen(true); return; }
    try { await prompt.prompt(); await prompt.userChoice; } finally { setPrompt(null); }
  };

  if (installed) return null;
  return <div className="mt-5">
    <button type="button" onClick={install} className="inline-flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50 px-4 py-2.5 text-sm font-bold text-brand-700 transition hover:bg-brand-100"><Download size={17} /> Ajouter TrajectAI à mon téléphone</button>
    {open && <div role="region" aria-label="Installer TrajectAI" className="mt-3 max-w-lg rounded-2xl border border-brand-100 bg-white p-4 text-sm shadow-card">
      <div className="flex items-start gap-3"><Smartphone size={20} className="mt-0.5 shrink-0 text-brand-700" /><div className="flex-1"><p className="font-bold">Retrouvez TrajectAI sur votre écran d’accueil</p>
        {isApple ? <p className="mt-2 leading-relaxed text-muted">Sur iPhone ou iPad, ouvrez ce site dans Safari, touchez <strong>Partager</strong>, puis <strong>Sur l’écran d’accueil</strong> et <strong>Ajouter</strong>.</p> : <p className="mt-2 leading-relaxed text-muted">Sur Android, ouvrez ce site dans Chrome, touchez le menu <strong>⋮</strong>, puis <strong>Ajouter à l’écran d’accueil</strong> ou <strong>Installer l’application</strong>.</p>}
        <p className="mt-2 text-xs text-muted">Une connexion Internet est nécessaire pour calculer vos trajets.</p>
      </div><button type="button" onClick={() => setOpen(false)} aria-label="Fermer les instructions" className="rounded-lg p-1 text-muted hover:text-ink"><X size={17} /></button></div>
    </div>}
  </div>;
}
