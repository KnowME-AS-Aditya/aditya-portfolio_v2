import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import gsap from '../../utils/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const fullGreeting = "Hello Wanderer, I'm";
  const [greeting, setGreeting] = useState("");
  const [typedDone, setTypedDone] = useState(false);

  // === REDUCED MOTION ===
  useLayoutEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set([
        ".hero-name",
        ".hero-tagline",
        ".hero-description",
        ".hero-cta .btn-outline",
        ".hero-cta .btn-ghost",
      ], { opacity: 1, y: 0 });
      setTypedDone(true);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set([
        ".hero-name",
        ".hero-tagline",
        ".hero-description",
        ".hero-cta .btn-outline",
        ".hero-cta .btn-ghost",
      ], { 
        opacity: 0, 
        y: 28,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // === TYPEWRITER EFFECT ===
  useEffect(() => {
    let i = 0;
    const speed = 90;
    let id: number;
    setGreeting("");
    setTypedDone(false);

    const type = () => {
      if (i < fullGreeting.length) {
        setGreeting(fullGreeting.slice(0, i + 1));
        i++;
        id = window.setTimeout(type, fullGreeting.charAt(i - 1) === ' ' ? speed / 2 : speed);
      } else {
        setTypedDone(true);
      }
    };

    id = window.setTimeout(type, 0);
    return () => window.clearTimeout(id);
  }, []);

  // === ENTRANCE ANIMATION ===
  useLayoutEffect(() => {
    if (!typedDone) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.08 });

      tl.to(".hero-name", { 
        opacity: 1, 
        y: 0, 
        duration: 0.9,
        ease: 'power3.out',
      })
      .to(".hero-tagline", { 
        opacity: 1, 
        y: 0, 
        duration: 0.7,
        ease: 'power3.out',
      }, "-=0.55")
      .to(".hero-description", { 
        opacity: 1, 
        y: 0, 
        duration: 0.65,
        ease: 'power3.out',
      }, "-=0.45")
      .to(".hero-cta .btn-outline, .hero-cta .btn-ghost", { 
        opacity: 1, 
        y: 0, 
        stagger: 0.15,
        duration: 0.55,
        ease: 'power3.out',
      }, "-=0.35");
    }, heroRef);

    return () => ctx.revert();
  }, [typedDone]);

  // === SCROLL-LINKED PARALLAX ===
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const hero = heroRef.current;
    if (!hero) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // Orbs parallax
      scrollTl.to('.hero-orb--primary', {
        y: 100,
        opacity: 0.3,
        ease: 'none',
      }, 0);

      scrollTl.to('.hero-orb--secondary', {
        y: 70,
        opacity: 0.2,
        ease: 'none',
      }, 0);

      scrollTl.to('.hero-orb--tertiary', {
        y: 50,
        opacity: 0.15,
        ease: 'none',
      }, 0);

      // Content fades
      scrollTl.to('.hero-content-wrapper', {
        y: -60,
        opacity: 0,
        ease: 'power1.in',
      }, 0);

    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" className="hero" ref={heroRef} aria-labelledby="intro-heading">
      <style>{`
        /* === GRADIENT ORBS === */
        .hero-orbs {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.5;
        }

        .hero-orb--primary {
          top: 5%;
          right: 10%;
          width: clamp(300px, 40vw, 600px);
          height: clamp(300px, 40vw, 600px);
          background: radial-gradient(
            circle at 30% 30%,
            rgba(255, 107, 0, 0.15) 0%,
            rgba(255, 107, 0, 0.05) 40%,
            transparent 70%
          );
        }

        .hero-orb--secondary {
          bottom: 10%;
          left: 5%;
          width: clamp(250px, 35vw, 500px);
          height: clamp(250px, 35vw, 500px);
          background: radial-gradient(
            circle at 60% 60%,
            rgba(139, 94, 60, 0.12) 0%,
            rgba(139, 94, 60, 0.04) 50%,
            transparent 70%
          );
        }

        .hero-orb--tertiary {
          top: 40%;
          left: 30%;
          width: clamp(200px, 25vw, 400px);
          height: clamp(200px, 25vw, 400px);
          background: radial-gradient(
            circle at 50% 50%,
            rgba(204, 85, 0, 0.08) 0%,
            transparent 60%
          );
          opacity: 0.4;
        }

        /* === HERO SECTION === */
        .hero {
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 0;
          text-align: left;
          padding-bottom: 20px;
        }

        .hero-bg-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 65% 35%, rgba(255, 107, 0, 0.06), transparent 70%);
          pointer-events: none;
          mix-blend-mode: multiply;
          opacity: .7;
          z-index: 1;
        }

        .hero-content-wrapper {
          position: relative;
          z-index: 2;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 600px) 1fr;
          align-items: center;
          gap: 40px;
          padding: 0 24px;
          max-width: 1100px;
          width: 100%;
        }

        .hero-content-wrapper > div:first-child {
          display: flex;
          flex-direction: column;
          justify-content: center;
          max-width: 600px;
        }

        .hero-greeting {
          color: var(--primary-color);
          font-family: 'SF Mono', 'Fira Code', monospace;
          font-size: 16px;
          font-weight: 400;
          margin: 0 0 30px 0;
          line-height: 1.1;
        }

        .hero-name {
          color: var(--text-color);
          font-size: clamp(40px, 8vw, 80px);
          font-weight: 600;
          margin: 0 0 12px 0;
          line-height: 1.1;
        }

        .hero-tagline {
          /* Word Art Style Gradient */
          background: linear-gradient(135deg, var(--text-color) 0%, var(--primary-color) 50%, #4A3A31 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
          
          font-size: clamp(20px, 4.5vw, 32px); /* Slightly larger */
          font-weight: 800; /* Extra bold for word art feel */
          letter-spacing: -0.02em;
          margin: 0 0 20px 0;
          line-height: 1.3;
          
          /* Subtle drop shadow to pop off the background */
          filter: drop-shadow(0px 2px 4px rgba(255, 107, 0, 0.15));
        }

        .hero-description {
          color: var(--muted);
          font-size: 18px;
          max-width: 540px;
          margin: 0 0 30px 0;
          line-height: 1.5;
        }

        .hero-cta {
          display: flex;
          gap: 16px;
          margin-bottom: 0;
        }

        .hero-cta a {
          transition: 
            transform 0.3s ease,
            box-shadow 0.3s ease,
            background-color 0.25s ease;
        }

        .hero-cta .btn-outline:hover {
          transform: translateY(-2px);
          box-shadow: 
            4px 4px 0 0 var(--primary-color),
            0 8px 20px -8px rgba(255, 107, 0, 0.3);
        }

        .hero-cta .btn-ghost:hover {
          transform: translateY(-2px);
          background: var(--accent-soft);
          box-shadow: 0 8px 20px -8px rgba(255, 107, 0, 0.25);
        }

        /* === MOBILE === */
        @media (max-width: 900px) {
          .hero-content-wrapper {
            display: block;
            padding: 0 16px;
          }

          .hero-content-wrapper > div:first-child {
            max-width: 100%;
          }

          .hero-orb--primary {
            top: -5%;
            right: -10%;
            opacity: 0.4;
          }

          .hero-orb--secondary {
            bottom: 5%;
            left: -10%;
            opacity: 0.3;
          }

          .hero-orb--tertiary {
            display: none;
          }
        }

        /* === CYBERPUNK PANELS === */
        .cyber-grid {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(42, 37, 32, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(42, 37, 32, 0.04) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .cyber-panel {
          position: absolute;
          z-index: 1;
          pointer-events: none;
        }

        /* === MAINFRAME SCREEN (behind image) === */
        .mainframe-screen {
          position: absolute;
          z-index: 1;
          width: 420px;
          height: 420px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border: 1.5px solid rgba(42, 37, 32, 0.25);
          border-radius: 4px;
          background: linear-gradient(
            145deg,
            rgba(42, 37, 32, 0.06) 0%,
            rgba(42, 37, 32, 0.03) 100%
          );
          pointer-events: none;
        }

        /* Corner cuts on mainframe */
        .mainframe-screen::before {
          content: '';
          position: absolute;
          top: -1px;
          right: -1px;
          width: 20px;
          height: 20px;
          border-top: 1.5px solid #FF6B00;
          border-right: 1.5px solid #FF6B00;
        }

        .mainframe-screen::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: -1px;
          width: 20px;
          height: 20px;
          border-bottom: 1.5px solid #FF6B00;
          border-left: 1.5px solid #FF6B00;
        }

        /* === NARROW TECH BARS extending from mainframe === */
        .tech-bar {
          position: absolute;
          pointer-events: none;
          background: rgba(42, 37, 32, 0.9);
          z-index: 0;
        }

        /* Bar 1: Top-right horizontal — SYS.ACTIVE */
        .tech-bar--1 {
          top: -30px;
          right: -60px;
          width: 160px;
          height: 28px;
          border-radius: 2px;
          border-left: 3px solid #FF6B00;
        }

        .tech-bar--1::before {
          content: '// SYS.ACTIVE';
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          font-family: var(--font-mono, monospace);
          font-size: 8px;
          letter-spacing: 0.15em;
          color: #FF6B00;
          white-space: nowrap;
        }

        .tech-bar--1::after {
          content: '';
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          width: 6px;
          height: 6px;
          background: #FF6B00;
          border-radius: 50%;
          box-shadow: 0 0 6px rgba(255, 107, 0, 0.5);
          animation: pulse-dot 2s infinite;
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        /* Bar 2: Right side vertical — STATUS */
        .tech-bar--2 {
          top: 20px;
          right: -56px;
          width: 24px;
          height: 140px;
          border-radius: 2px;
          border-top: 2px solid #FF6B00;
        }

        /* Chevron stripes inside bar 2 */
        .tech-bar--2 .cyber-chevrons {
          position: absolute;
          top: 14px;
          left: 4px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .tech-bar--2 .cyber-chevrons span {
          display: block;
          height: 1.5px;
          background: #FF6B00;
        }

        .tech-bar--2 .cyber-chevrons span:nth-child(1) { width: 16px; opacity: 0.7; }
        .tech-bar--2 .cyber-chevrons span:nth-child(2) { width: 12px; opacity: 0.5; }
        .tech-bar--2 .cyber-chevrons span:nth-child(3) { width: 8px; opacity: 0.35; }
        .tech-bar--2 .cyber-chevrons span:nth-child(4) { width: 14px; opacity: 0.55; }
        .tech-bar--2 .cyber-chevrons span:nth-child(5) { width: 6px; opacity: 0.2; }
        .tech-bar--2 .cyber-chevrons span:nth-child(6) { width: 10px; opacity: 0.4; }

        /* Bar 3: Right side lower — DOTS */
        .tech-bar--3 {
          bottom: 40px;
          right: -50px;
          width: 32px;
          height: 100px;
          border-radius: 2px;
          border-bottom: 2px solid #FF6B00;
        }

        .tech-bar--3 .cyber-dots {
          position: absolute;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          display: grid;
          grid-template-columns: repeat(3, 4px);
          gap: 5px;
        }

        .tech-bar--3 .cyber-dots span {
          width: 4px;
          height: 4px;
          background: #FF6B00;
          border-radius: 50%;
          opacity: 0.2;
        }

        .tech-bar--3 .cyber-dots span:nth-child(3n) { opacity: 0.6; }
        .tech-bar--3 .cyber-dots span:nth-child(5n) { opacity: 0.8; }

        /* Bar 4: Top horizontal narrow bar */
        .tech-bar--4 {
          top: -18px;
          left: 20px;
          width: 80px;
          height: 5px;
          border-radius: 1px;
          background: linear-gradient(90deg, #FF6B00, rgba(42, 37, 32, 0.9));
        }

        /* Mobile: simplify mainframe bars */
        @media (max-width: 900px) {
          .mainframe-screen {
            width: 320px;
            height: 320px;
          }
          .tech-bar--1,
          .tech-bar--2,
          .tech-bar--3,
          .tech-bar--4 {
            display: none;
          }
        }

        /* Bottom-left corner bracket */
        .cyber-panel--bl {
          bottom: 80px;
          left: clamp(16px, 5vw, 80px);
          width: 120px;
          height: 120px;
        }

        .cyber-panel--bl::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 40px;
          border-bottom: 2px solid rgba(42, 37, 32, 0.6);
          border-left: 2px solid rgba(42, 37, 32, 0.6);
        }

        .cyber-panel--bl::after {
          content: '28.6139°N  77.2090°E';
          position: absolute;
          bottom: -18px;
          left: 0;
          font-family: var(--font-mono, monospace);
          font-size: 8px;
          letter-spacing: 0.1em;
          color: rgba(42, 37, 32, 0.35);
          white-space: nowrap;
        }

        /* Top-left corner accent */
        .cyber-panel--tl {
          top: 80px;
          left: clamp(16px, 5vw, 80px);
          width: 60px;
          height: 60px;
        }

        .cyber-panel--tl::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 24px;
          height: 24px;
          border-top: 2px solid #FF6B00;
          border-left: 2px solid #FF6B00;
        }

        .cyber-panel--tl::after {
          content: '//';
          position: absolute;
          top: 28px;
          left: 0;
          font-family: var(--font-mono, monospace);
          font-size: 14px;
          font-weight: 700;
          color: #FF6B00;
          opacity: 0.6;
        }

        /* Horizontal dash line — left side */
        .cyber-dash-line {
          position: absolute;
          left: 0;
          top: 45%;
          width: clamp(60px, 10vw, 160px);
          height: 1px;
          z-index: 1;
          pointer-events: none;
        }

        .cyber-dash-line::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            90deg,
            rgba(42, 37, 32, 0.25) 0px,
            rgba(42, 37, 32, 0.25) 8px,
            transparent 8px,
            transparent 14px
          );
        }

        .cyber-dash-line::after {
          content: '';
          position: absolute;
          right: -4px;
          top: -3px;
          width: 7px;
          height: 7px;
          background: #FF6B00;
          border-radius: 50%;
          opacity: 0.6;
        }

        /* Bottom-right crosshair target */
        .cyber-crosshair {
          position: absolute;
          bottom: 100px;
          right: clamp(20px, 8vw, 120px);
          width: 40px;
          height: 40px;
          z-index: 1;
          pointer-events: none;
        }

        .cyber-crosshair::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 1px solid rgba(42, 37, 32, 0.2);
          border-radius: 50%;
        }

        .cyber-crosshair::after {
          content: '+';
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono, monospace);
          font-size: 16px;
          color: rgba(42, 37, 32, 0.3);
        }

        /* === HERO IMAGE SIZING === */
        .hero-image-wrapper {
          position: relative;
          width: 360px;
          height: 360px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .hero-image-photo {
          width: 360px;
          height: 360px;
          border-radius: 50%;
          object-fit: cover;
          box-shadow: 0 14px 42px rgba(42, 37, 32, 0.2);
          border: 1px solid rgba(255, 107, 0, 0.2);
          flex-shrink: 0;
          position: relative;
          z-index: 2;
        }

        /* Mobile: hide complex panels and align image border */
        @media (max-width: 900px) {
          .cyber-panel--tr { display: none; }
          .cyber-panel--bl { display: none; }
          .cyber-crosshair { display: none; }
          .cyber-dash-line { display: none; }
          .cyber-panel--tl {
            top: 60px;
            left: 16px;
          }
          
          .hero-image-wrapper,
          .hero-image-photo {
            width: 320px;
            height: 320px;
          }
        }
      `}</style>

      {/* === CYBERPUNK GRID OVERLAY === */}
      <div className="cyber-grid" aria-hidden="true" />

      {/* === CYBERPUNK GRAPHIC PANELS === */}
      <div className="cyber-panel cyber-panel--bl" aria-hidden="true" />
      <div className="cyber-panel cyber-panel--tl" aria-hidden="true" />
      <div className="cyber-dash-line" aria-hidden="true" />
      <div className="cyber-crosshair" aria-hidden="true" />

      {/* === ATMOSPHERIC ORBS === */}
      <div className="hero-orbs" aria-hidden="true">
        <div className="hero-orb hero-orb--primary" />
        <div className="hero-orb hero-orb--secondary" />
        <div className="hero-orb hero-orb--tertiary" />
      </div>

      <div className="hero-bg-overlay" aria-hidden="true" />

      <div className="hero-content-wrapper">
        <div>
          <h1 id="intro-heading" className="hero-greeting" aria-label={fullGreeting}>
            <span className="typed">{greeting}</span>
          </h1>
          <h2 className="hero-name gradient-text">Aditya Ranjan Sahoo</h2>
          <h3 className="hero-tagline">Backend Engineer • Cloud & IoT Enthusiast</h3>
          <p className="hero-description">
             I build systems that handle complexity without 
             becoming complex—designing APIs, distributed services in Internet Of Things, and 
             cloud infrastructure that scale predictably under real-world constraints.
          </p>
          <div className="hero-cta">
            <a href="/AdityaRanjanSahoo_Acctr.pdf" className="btn-outline btn-lg" target="_blank" rel="noopener noreferrer">Resume</a>
            <a href="#contact" className="btn-ghost btn-lg">Get in touch</a>
          </div>
        </div>

        <div className="hero-image-wrapper">
          {/* === MAINFRAME SCREEN BACKDROP === */}
          <div className="mainframe-screen" aria-hidden="true">
            {/* Tech bars extending from mainframe */}
            <div className="tech-bar tech-bar--1" />
            <div className="tech-bar tech-bar--2">
              <div className="cyber-chevrons">
                <span /><span /><span /><span /><span /><span />
              </div>
            </div>
            <div className="tech-bar tech-bar--3">
              <div className="cyber-dots">
                <span /><span /><span />
                <span /><span /><span />
                <span /><span /><span />
              </div>
            </div>
            <div className="tech-bar tech-bar--4" />
          </div>
          {/* Binary matrix left side */}
          <div
            style={{
              position: 'absolute',
              left: '-50px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 1,
              width: '50px',
              height: '360px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8A8078',
              fontSize: '10px',
              fontFamily: "'Source Code Pro', monospace",
              fontWeight: 600,
              textShadow: '0 0 10px rgba(42,37,32,0.15)',
              opacity: 0.5,
              lineHeight: 1.3,
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              overflow: 'hidden',
              whiteSpace: 'pre',
            }}
            aria-hidden="true"
          >
            01010{'\n'}10101{'\n'}11001{'\n'}00110{'\n'}10101
          </div>

          {/* Main image */}
          <img
            src="/portfolio2.webp"
            alt="Aditya Ranjan Sahoo"
            className="hero-image-photo"
          />

          {/* Binary matrix right side */}
          <div
            style={{
              position: 'absolute',
              right: '-50px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 1,
              width: '50px',
              height: '360px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#8A8078',
              fontSize: '10px',
              fontFamily: "'Source Code Pro', monospace",
              fontWeight: 600,
              textShadow: '0 0 10px rgba(42,37,32,0.15)',
              opacity: 0.5,
              lineHeight: 1.3,
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              overflow: 'hidden',
              whiteSpace: 'pre',
            }}
            aria-hidden="true"
          >
            10101{'\n'}01010{'\n'}00110{'\n'}11001{'\n'}01010
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;