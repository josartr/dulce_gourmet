import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Ensure canonical and OpenGraph URLs resolve cleanly in client SPA contexts
if (typeof window !== 'undefined') {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical && (!canonical.getAttribute('href') || canonical.getAttribute('href') === '/')) {
    canonical.href = currentUrl;
  }
  const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (ogUrl && (!ogUrl.content || ogUrl.content === '/')) {
    ogUrl.content = currentUrl;
  }
}

createRoot(document.getElementById('root')!).render(<App />);
