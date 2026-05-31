import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Fade out and remove the static loading fallback screen once React mounts
const fallback = document.getElementById('fallback');
if (fallback) {
  fallback.style.opacity = '0';
  setTimeout(() => {
    fallback.remove();
  }, 500);
}
document.body.setAttribute('data-mounted', 'true');
