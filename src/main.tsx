

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  window.addEventListener('load', () => {
    setTimeout(() => ScrollTrigger.refresh(), 60);
  });
}

const rootElem = document.getElementById('root');
const root = ReactDOM.createRoot(rootElem as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
