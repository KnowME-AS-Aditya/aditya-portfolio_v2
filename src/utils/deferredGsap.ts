import gsap from './gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export const ensureScrollTrigger = () => {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
};

export const initScrollTriggerOnDemand = () => {
  if (registered) return;

  const init = () => {
    ensureScrollTrigger();
    window.removeEventListener('scroll', init);
    window.removeEventListener('touchstart', init);
    window.removeEventListener('mousemove', init);
  };

  // First user intent
  window.addEventListener('scroll', init, { once: true, passive: true });
  window.addEventListener('touchstart', init, { once: true, passive: true });
  window.addEventListener('mousemove', init, { once: true, passive: true });

  // Safety fallback
  setTimeout(() => {
    if (!registered) ensureScrollTrigger();
  }, 2000);
};
