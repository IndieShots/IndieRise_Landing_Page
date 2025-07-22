import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import ReactGA from 'react-ga4';
import { getCLS, getFID, getLCP } from 'web-vitals';

// Initialize Google Analytics
ReactGA.initialize('G-D9E7KFYDJK');
ReactGA.send('pageview');

// Report Web Vitals to Google Analytics
function sendToGA({ name, delta, id }) {
  ReactGA.event(name, {
    event_category: 'Web Vitals',
    value: Math.round(name === 'CLS' ? delta * 1000 : delta),
    event_label: id,
    non_interaction: true,
  });
}
getCLS(sendToGA);
getFID(sendToGA);
getLCP(sendToGA);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
