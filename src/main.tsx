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

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
