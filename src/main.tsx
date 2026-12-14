import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import App from './App';

// Vercel Web Analytics: צפיות בעמוד בלבד, בלי אירועים מותאמים ובלי נתונים אישיים.
inject();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
