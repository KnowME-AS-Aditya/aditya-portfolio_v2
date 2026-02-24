import { useLayoutEffect } from 'react';
import gsap from '../../utils/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const MOBILE_BREAK = 820;
const SCRUB = 0.6;
const DEBUG = false;

const D_TITLE = 0.9;
const D_WALLPAPER = 1.2;

const starFX = (el: HTMLElement | null) => {
  if (!el) return;
  el.classList.add('star-shine');
  setTimeout(() => el.classList.remove('star-shine'), 1100);
};

export const useParallaxSections = (active = true) => {
  useLayoutEffect(() => {
    if (!active || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= MOBILE_BREAK;

      ScrollTrigger.getAll().forEach(st => {
        const id = (st.vars as any)?.id;
        if (typeof id === 'string' && id.startsWith('wp-')) st.kill();
      });

      gsap.utils.toArray<HTMLElement>('.wallpaper-section').forEach((section, idx) => {
        if (!section) return;
        if (section.classList.contains('no-parallax')) return;
        if (!section.id) section.id = `wp-section-${idx}`;

        const wallpaper = section.querySelector<HTMLElement>('.section-wallpaper');
        const title = section.querySelector<HTMLElement>('.wallpaper-title');
        const bgTitle = section.querySelector<HTMLElement>('.wallpaper-bg-title');
        const content = section.querySelector<HTMLElement>('.section-content');

        if (!wallpaper || !title || !content) return;

        // Allow per-section tweaks: make Projects wallpaper less dominant on initial layout
        const isProjects = section.classList.contains('projects-section');
        if (isProjects) {
          // less extreme x offset, slight downscale so wallpaper fits in section gaps
          gsap.set(wallpaper, { xPercent: -70, opacity: 1, scale: 0.98 });
          gsap.set(title, { opacity: 0, yPercent: 6, scale: 1.02, transformOrigin: 'center center' });
          if (bgTitle) gsap.set(bgTitle, { opacity: 0.6, scale: 1.04, xPercent: -3 });
          gsap.set(content, { opacity: 0, y: 36 });
        } else {
          gsap.set(wallpaper, { xPercent: -100, opacity: 1 });
          gsap.set(title, { opacity: 0, yPercent: 10, scale: 1.05, transformOrigin: 'center center' });
          if (bgTitle) gsap.set(bgTitle, { opacity: 0.5, scale: 1.1, xPercent: -5 });
          gsap.set(content, { opacity: 0, y: 50 });
        }

        if (isMobile) {
          ScrollTrigger.create({
            trigger: section,
            start: 'top 85%',
            once: true,
            onEnter: () => {
              gsap.to(wallpaper, { xPercent: 0, duration: 0.8, ease: 'power2.out' });
              gsap.to(title, { opacity: 1, yPercent: 0, scale: 1, duration: 0.8, ease: 'power2.out', delay: 0.1 });
              gsap.to(content, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', delay: 0.2 });
              starFX(title);
            },
            invalidateOnRefresh: true,
          });
          return;
        }

        const wallpaperTl = gsap.timeline({
          scrollTrigger: {
            id: `wp-wall-${section.id}`,
            trigger: section,
            start: 'top 75%',
            end: 'top 40%',
            scrub: SCRUB,
            markers: DEBUG,
            invalidateOnRefresh: true,
          },
        });

        wallpaperTl
          .to(wallpaper, { xPercent: -10, ease: 'power3.out', duration: D_WALLPAPER }, 0)
          .to(title, { opacity: 1, yPercent: 0, scale: 1, ease: 'power2.out', duration: D_TITLE }, 0)
          .to(bgTitle, { opacity: 1, xPercent: -2, scale: 1.05, ease: 'power2.out', duration: 0.9 }, 0);

        gsap.fromTo(
          content,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              id: `wp-content-${section.id}`,
              trigger: section,
              start: 'top 70%',
              end: 'bottom 65%',
              toggleActions: 'play none none reverse',
              markers: DEBUG,
              onEnter: () => starFX(title),
              invalidateOnRefresh: true,
            },
          }
        );

        if (section.id === 'experience') {
          gsap.utils.toArray<HTMLElement>('.timeline-item').forEach((item, i) => {
            gsap.fromTo(
              item,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                delay: i * 0.15,
                scrollTrigger: {
                  trigger: item,
                  start: 'top 80%',
                  end: 'top 60%',
                  toggleActions: 'play none none reverse',
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        }

        if (section.id === 'projects') {
          gsap.utils.toArray<HTMLElement>('.project-card').forEach((card, i) => {
            gsap.fromTo(
              card,
              { opacity: 0, y: 40 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                delay: i * 0.15,
                scrollTrigger: {
                  trigger: card,
                  start: 'top 80%',
                  end: 'top 60%',
                  toggleActions: 'play none none reverse',
                  invalidateOnRefresh: true,
                },
              }
            );
          });
        }
      });
    });

    const refresh = () => {
      try {
        ScrollTrigger.refresh();
      } catch {}
    };

    // Debounce refresh on resize with 150ms throttle
    let resizeTimeout: any;
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(refresh, 150);
    };

    window.addEventListener('resize', onResize);
    const t = setTimeout(refresh, 150);

    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', onResize);
      ScrollTrigger.getAll().forEach(st => {
        const id = (st.vars as any)?.id;
        if (typeof id === 'string' && id.startsWith('wp-')) st.kill();
      });
      ctx.revert();
    };
  }, [active]);
};
export default useParallaxSections;
