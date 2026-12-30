import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Older builds cached the original 50-90 MB product videos (CacheFirst, unchanged
// filenames) in these runtime caches. Drop them so returning visitors get the
// new lightweight clips immediately instead of re-downloading gigabytes.
if (typeof caches !== 'undefined') {
  Promise.all(
    ['videos', 'images'].map((name) => caches.delete(name).catch(() => false)),
  ).catch(() => {});
}

// When a newer service worker takes over an already-controlled page (e.g. after
// a deploy), reload once so the tab switches to the new build immediately
// instead of running stale JS until the user refreshes manually. Fresh visits
// are skipped because there is no controller when the page first loads.
if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded) return;
    reloaded = true;
    window.location.reload();
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
