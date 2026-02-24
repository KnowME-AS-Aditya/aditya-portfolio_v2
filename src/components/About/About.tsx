// src/components/sections/About.tsx

import React, { useEffect, useRef } from 'react';
import gsap from '../../utils/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const bgTitleEl = section.querySelector<HTMLElement>('.about-wp-bg');
    const titleEl = section.querySelector<HTMLElement>('.about-wp-title');
    const starEl = section.querySelector<HTMLElement>('.about-star-bloom');
    const cardEl = section.querySelector<HTMLElement>('.about-card');
    const innerEl = section.querySelector<HTMLElement>('.about-inner');

    // Reset all initial states
    gsap.set(bgTitleEl, { opacity: 0.06, scale: 1, filter: 'blur(2px)' });
    gsap.set(titleEl, { opacity: 0.08, scale: 1, filter: 'blur(1.5px)' });
    gsap.set(starEl, { opacity: 0, scale: 1 });
    gsap.set(cardEl, { opacity: 0, y: 20 }); // Reduced from 40 → 20
    gsap.set(innerEl, { opacity: 0, y: 10 }); // Reduced from 20 → 10

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(cardEl, { opacity: 1, y: 0 });
      gsap.set(innerEl, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 820;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isMobile ? 'top 80%' : 'top 70%', // Trigger earlier!
          once: true,
          // Optional: add markers for debugging
          // markers: true,
        },
      });

      // Phase 1: Wallpaper lifts
      tl.to(bgTitleEl, {
        opacity: 0.4,
        scale: 1.04,
        filter: 'blur(0px)',
        duration: isMobile ? 0.6 : 0.9,
        ease: 'power2.out',
      }, 0);

      tl.to(titleEl, {
        opacity: 0.75,
        scale: 1.02,
        filter: 'blur(0px)',
        duration: isMobile ? 0.5 : 0.8,
        ease: 'power2.out',
      }, isMobile ? 0.1 : 0.1);

      // Phase 2: Star bloom
      tl.to(starEl, {
        opacity: 0.45,
        scale: 1.08,
        duration: isMobile ? 0.1 : 0.15,
        ease: 'power2.out',
      }, isMobile ? 0.2 : 0.35);

      tl.to(starEl, {
        opacity: 0,
        scale: 1.15,
        duration: isMobile ? 0.4 : 0.6,
        ease: 'power1.out',
      }, isMobile ? 0.3 : 0.5);

      // Phase 3: Wallpaper demotes
      tl.to(bgTitleEl, {
        opacity: 0.06,
        scale: 1,
        filter: 'blur(2px)',
        duration: isMobile ? 0.5 : 0.8,
        ease: 'power2.inOut',
      }, isMobile ? 0.4 : 0.55);

      tl.to(titleEl, {
        opacity: 0.08,
        scale: 1,
        filter: 'blur(1.5px)',
        duration: isMobile ? 0.5 : 0.8,
        ease: 'power2.inOut',
      }, isMobile ? 0.4 : 0.55);

      // Phase 4: Card enters
      tl.to(cardEl, {
        opacity: 1,
        y: 0,
        duration: isMobile ? 0.6 : 0.8,
        ease: 'power3.out',
      }, isMobile ? 0.5 : 0.6);

      tl.to(innerEl, {
        opacity: 1,
        y: 0,
        duration: isMobile ? 0.5 : 0.7,
        ease: 'power3.out',
      }, isMobile ? 0.6 : 0.75);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="no-parallax"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: typeof window !== 'undefined' && window.innerWidth <= 820 ? 'auto' : '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        overflow: 'visible',
        paddingTop: 'clamp(60px, 8vh, 90px)',
        paddingBottom: 'clamp(60px, 8vh, 90px)',
      }}
    >
      <style>{aboutStyles}</style>

      {/* ── Premium ambient background layers ── */}
      <div className="about-ambient" aria-hidden="true">
        <div className="about-amb-glow-1" />
        <div className="about-amb-glow-2" />
        <div className="about-amb-scan" />
      </div>

      <div className="about-wp-layer" aria-hidden="true">
        <div className="about-wp-bg">ABOUT</div>
        <div className="about-wp-title">ABOUT</div>
        <div className="about-star-bloom" />
      </div>

      {/* Content wrapper */}
      <div className="about-content-wrapper">
        <div className="about-card">
          {/* ── Inner ambient glows ── */}
          <div className="card-glow-1" aria-hidden="true" />
          <div className="card-glow-2" aria-hidden="true" />
          <div className="card-glow-center" aria-hidden="true" />

          {/* ── Glyph decorations ── */}
          <div className="ag-dots-top" aria-hidden="true" />
          <div className="ag-dots-bottom" aria-hidden="true" />
          <div className="ag-bar-tl" aria-hidden="true" />
          <div className="ag-bar-tr" aria-hidden="true" />
          <div className="ag-chevrons-l" aria-hidden="true">
            <span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <div className="ag-chevrons-r" aria-hidden="true">
            <span /><span /><span /><span /><span /><span />
          </div>
          <div className="ag-dash-bot" aria-hidden="true" />
          <div className="ag-x-bl" aria-hidden="true" />
          <div className="ag-x-tr" aria-hidden="true" />
          <div className="ag-diamonds-l" aria-hidden="true">{'\u25C7\u25C7\u25C7\u25C7'}</div>
          <div className="ag-diamonds-r" aria-hidden="true">{'\u25C7\u25C7\u25C7'}</div>

          <span className="section-label">// ABOUT</span>

          <h2>About Me</h2>

          <div className="about-inner">
            <div className="competency-chips" aria-label="Core Competencies">
              <span className="comp-chip">Backend Infrastructure</span>
              <span className="comp-chip">Distributed Systems</span>
              <span className="comp-chip">Data Pipelines</span>
              <span className="comp-chip">Applied AI</span>
              <span className="comp-chip">Edge-to-Cloud Systems</span>
            </div>

            <div className="semantic-blocks">
              <div className="semantic-block">
                <div className="side-rail">SYSTEM THINKING</div>
                <div className="block-content">
                  <h3 className="inline-header">WHO I AM</h3>
                  <p>I am Aditya, a backend-focused engineer interested in building systems that remain understandable, reliable, and <strong>observable</strong> under real-world constraints.</p>
                </div>
              </div>

              <div className="semantic-block">
                <div className="side-rail">ENGINEERING STYLE</div>
                <div className="block-content">
                  <h3 className="inline-header">WHAT I DO</h3>
                  <p>My work centers around designing APIs, modeling data carefully, and reasoning about <strong>system behavior</strong> beyond the happy path — handling <strong>failure states</strong>, performance tradeoffs, and long-term maintainability across cloud and <strong>distributed environments</strong>.</p>
                </div>
              </div>

              <div className="semantic-block">
                <div className="side-rail">WORKFLOW</div>
                <div className="block-content">
                  <h3 className="inline-header">HOW I WORK</h3>
                  <p>I learn by building. Most of my projects evolve through iterative experimentation: defining a problem, testing assumptions quickly, and refining architecture only when complexity proves necessary.</p>
                </div>
              </div>

              <div className="semantic-block">
                <div className="side-rail">INTERESTS</div>
                <div className="block-content">
                  <h3 className="inline-header">ENGINEERING INTERESTS</h3>
                  <p>I am particularly drawn to <strong>backend infrastructure</strong>, <strong>data pipelines</strong>, <strong>applied AI integration</strong>, and edge-to-cloud systems where software interacts with the physical world.</p>
                </div>
              </div>
            </div>

            <div className="goal-block">
              <h3 className="inline-header">GOAL</h3>
              <p>My goal is simple: understand systems deeply enough to diagnose ambiguity, reduce operational friction, and ship solutions that continue to work long after deployment.</p>
            </div>
          </div>

          {/* ── Bottom status readout ── */}
          <div className="about-readout" aria-hidden="true">
            <span className="readout-tag">SYS.PROFILE</span>
            <span className="readout-sep" />
            <span className="readout-dots"><span /><span /><span /></span>
            <span className="readout-line" />
            <span className="readout-status">LOADED</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// ABOUT STYLES
// ============================================================================
const aboutStyles = `
  /* === WALLPAPER LAYER === */
  #about .about-wp-layer {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    height: 100%;
    max-height: 600px;
  }

  @media (min-width: 821px) {
    #about .about-wp-layer {
      max-height: none;
      height: 100vh;
    }
  }

  #about .about-wp-bg {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono, monospace);
    font-size: clamp(80px, 18vw, 360px);
    font-weight: 800;
    color: rgba(255, 107, 0, 0.35);
    letter-spacing: -6px;
  }

  #about .about-wp-title {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono, monospace);
    font-size: clamp(70px, 15vw, 300px);
    font-weight: 700;
    color: #FF6B00;
    letter-spacing: -2px;
  }

  #about .about-star-bloom {
    position: absolute;
    inset: -20%;
    background: radial-gradient(
      ellipse at center,
      rgba(255,255,255,0.85) 0%,
      rgba(255,255,255,0.35) 18%,
      rgba(200,240,255,0.12) 42%,
      transparent 70%
    );
    filter: blur(3px);
    mix-blend-mode: soft-light;
  }

  /* === CONTENT WRAPPER === */
  #about .about-content-wrapper {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 900px;
    margin: 0 auto;
    padding: 0 24px;
  }

  /* === CONTENT CARD === */
  #about .about-card {
    position: relative;
    width: 100%;
    padding: clamp(32px, 6vw, 56px);
    background: linear-gradient(
      165deg,
      rgba(250, 247, 243, 0.97) 0%,
      rgba(245, 240, 235, 0.95) 40%,
      rgba(248, 244, 238, 0.93) 70%,
      rgba(252, 249, 245, 0.92) 100%
    );
    border-radius: 8px;
    border: 1px solid rgba(42, 37, 32, 0.08);
    box-shadow:
      0 25px 70px -20px rgba(42, 37, 32, 0.12),
      0 0 50px -10px rgba(255, 140, 50, 0.08),
      0 0 100px -20px rgba(255, 107, 0, 0.06),
      0 0 160px -30px rgba(200, 160, 120, 0.05);
    backdrop-filter: blur(16px);
    overflow: visible;
  }

  /* ── Inner ambient glow: warm orange — upper right corner ── */
  #about .card-glow-1 {
    position: absolute;
    top: -20px;
    right: -20px;
    width: 220px;
    height: 200px;
    background: radial-gradient(
      ellipse at 70% 30%,
      rgba(255, 140, 50, 0.12) 0%,
      rgba(255, 107, 0, 0.05) 35%,
      transparent 65%
    );
    filter: blur(40px);
    pointer-events: none;
    z-index: 0;
    border-radius: 8px;
  }

  /* ── Inner ambient glow: warm cream — lower left ── */
  #about .card-glow-2 {
    position: absolute;
    bottom: -15px;
    left: -15px;
    width: 200px;
    height: 180px;
    background: radial-gradient(
      ellipse at 30% 70%,
      rgba(200, 160, 120, 0.1) 0%,
      rgba(180, 150, 110, 0.04) 35%,
      transparent 65%
    );
    filter: blur(35px);
    pointer-events: none;
    z-index: 0;
    border-radius: 8px;
  }

  /* ── Inner ambient glow: soft center warmth ── */
  #about .card-glow-center {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 80%;
    height: 60%;
    background: radial-gradient(
      ellipse at center,
      rgba(255, 200, 150, 0.06) 0%,
      transparent 55%
    );
    filter: blur(50px);
    pointer-events: none;
    z-index: 0;
  }

  /* Tech grid overlay */
  #about .about-card::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.025;
    background-image:
      linear-gradient(rgba(42, 37, 32, 0.6) 1px, transparent 1px),
      linear-gradient(90deg, rgba(42, 37, 32, 0.6) 1px, transparent 1px);
    background-size: 40px 40px;
    border-radius: 8px;
    z-index: 0;
  }

  /* Corner bracket — top-left (uses a separate element since ::before is used for grid) */
  #about .about-card::after {
    content: '';
    position: absolute;
    bottom: -1px;
    right: -1px;
    width: 28px;
    height: 28px;
    border-bottom: 2px solid #FF6B00;
    border-right: 2px solid #FF6B00;
    border-radius: 0 0 8px 0;
    pointer-events: none;
    z-index: 2;
  }

  /* Top-left corner bracket via box-shadow trick on section-label */
  #about .section-label {
    display: block;
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    letter-spacing: 0.15em;
    color: #FF6B00;
    margin-bottom: 10px;
    opacity: 0.6;
    position: relative;
    z-index: 1;
  }

  /* Top-left corner bracket (extra element) */
  #about .section-label::before {
    content: '';
    position: absolute;
    top: calc(-1 * clamp(32px, 6vw, 56px));
    left: calc(-1 * clamp(32px, 6vw, 56px));
    width: 28px;
    height: 28px;
    border-top: 2px solid #FF6B00;
    border-left: 2px solid #FF6B00;
    border-radius: 8px 0 0 0;
    pointer-events: none;
  }

  #about .about-card h2 {
    font-family: var(--font-heading);
    font-size: clamp(1.8rem, 3.2vw, 2.4rem);
    font-weight: 800; /* Extra bold */
    letter-spacing: 0.01em;
    margin: 0 0 28px 0;
    color: var(--text-color, #333333); /* Solid near-black instead of gradient */
    filter: drop-shadow(0 2px 3px rgba(42, 37, 32, 0.1));
    padding-bottom: 16px;
    border-bottom: 1px dashed rgba(255, 107, 0, 0.2);
    position: relative;
    z-index: 1;
  }

  #about .about-inner {
    display: block;
    max-width: 800px;
    position: relative;
    z-index: 1;
  }

  /* Competency Chips */
  #about .competency-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 32px;
    padding-bottom: 24px;
    border-bottom: 1px dashed rgba(42, 37, 32, 0.1);
  }

  #about .comp-chip {
    font-family: var(--font-mono, monospace);
    font-size: 11px;
    font-weight: 500;
    color: var(--text-color, #333333);
    background: rgba(42, 37, 32, 0.04);
    border: 1px solid rgba(42, 37, 32, 0.08);
    border-radius: 4px;
    padding: 6px 12px;
    letter-spacing: 0.02em;
  }

  /* Semantic Blocks */
  #about .semantic-blocks {
    display: flex;
    flex-direction: column;
    gap: 32px;
  }

  #about .semantic-block {
    display: grid;
    grid-template-columns: 140px 1fr;
    gap: 24px;
    align-items: baseline;
  }

  @media (max-width: 600px) {
    #about .semantic-block {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    #about .side-rail {
      text-align: left;
      border-right: none;
      border-left: 1px solid rgba(255, 107, 0, 0.2);
      padding-right: 0;
      padding-left: 12px;
    }
  }

  /* Side Rail */
  #about .side-rail {
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    font-weight: 600;
    color: var(--primary-color, #FF6B00);
    opacity: 0.7;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-align: right;
    position: relative;
    padding-right: 16px;
    border-right: 1px solid rgba(255, 107, 0, 0.2);
  }

  /* Block Content */
  #about .block-content, #about .goal-block {
    max-width: 70ch; /* Reading comfort optimization */
  }

  /* Inline Header */
  #about .inline-header {
    font-family: var(--font-mono, monospace);
    font-size: 10px;
    font-weight: 700;
    color: rgba(42, 37, 32, 0.45);
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin: 0 0 8px 0;
  }

  /* Paragraph adjustments */
  #about .about-inner p {
    color: var(--text-color, #333333);
    font-size: 15px; 
    font-weight: 400; 
    line-height: 1.8; 
    margin-bottom: 0; 
  }

  /* Strategic Keyword Emphasis */
  #about .about-inner p strong {
    font-weight: 600;
    color: #1a1a1a;
  }

  /* Goal Block */
  #about .goal-block {
    margin-top: 40px;
    padding-left: 20px;
    border-left: 2px solid var(--primary-color, #FF6B00);
    background: linear-gradient(90deg, rgba(255, 107, 0, 0.03) 0%, transparent 100%);
    padding-top: 16px;
    padding-bottom: 16px;
    border-radius: 0 4px 4px 0;
  }

  #about .goal-block p {
    font-size: 16px;
    font-weight: 500;
    line-height: 1.7;
    margin: 0;
  }

  /* ═══════════════════════════════════════
     GLYPH DECORATIONS
     ═══════════════════════════════════════ */

  /* Top dot row */
  #about .ag-dots-top {
    position: absolute;
    top: -8px; left: 36px; right: 36px;
    height: 3px;
    pointer-events: none; z-index: 3;
    background-image: radial-gradient(circle at center, #FF6B00 1px, transparent 1px);
    background-size: 8px 3px;
    opacity: 0.45;
  }

  /* Bottom dot row */
  #about .ag-dots-bottom {
    position: absolute;
    bottom: -8px; left: 50px; right: 50px;
    height: 3px;
    pointer-events: none; z-index: 3;
    background-image: radial-gradient(circle at center, #FF6B00 1px, transparent 1px);
    background-size: 10px 3px;
    opacity: 0.3;
  }

  /* Top-left status bar */
  #about .ag-bar-tl {
    position: absolute;
    top: -6px; left: 40px;
    width: 28px; height: 4px;
    background: #FF6B00;
    opacity: 0.6;
    border-radius: 0 0 2px 2px;
    pointer-events: none; z-index: 3;
  }

  /* Top-right status bar */
  #about .ag-bar-tr {
    position: absolute;
    top: -6px; right: 40px;
    width: 20px; height: 4px;
    background: #FF6B00;
    opacity: 0.4;
    border-radius: 0 0 2px 2px;
    pointer-events: none; z-index: 3;
  }

  /* Left chevron stripe */
  #about .ag-chevrons-l {
    position: absolute;
    top: 70px; left: -14px;
    width: 8px; height: 70px;
    pointer-events: none; z-index: 3;
    display: flex; flex-direction: column; gap: 4px;
  }

  #about .ag-chevrons-l span {
    display: block; width: 100%; height: 2px;
    background: #FF6B00;
    transform: skewY(-25deg);
  }
  #about .ag-chevrons-l span:nth-child(odd) { opacity: 0.6; }
  #about .ag-chevrons-l span:nth-child(even) { opacity: 0.25; }

  /* Right chevron stripe */
  #about .ag-chevrons-r {
    position: absolute;
    bottom: 80px; right: -14px;
    width: 8px; height: 50px;
    pointer-events: none; z-index: 3;
    display: flex; flex-direction: column; gap: 4px;
  }

  #about .ag-chevrons-r span {
    display: block; width: 100%; height: 2px;
    background: #FF6B00;
    transform: skewY(25deg);
  }
  #about .ag-chevrons-r span:nth-child(odd) { opacity: 0.55; }
  #about .ag-chevrons-r span:nth-child(even) { opacity: 0.2; }

  /* Bottom dashed line */
  #about .ag-dash-bot {
    position: absolute;
    bottom: -6px; left: 28px;
    width: 45%;
    height: 1px;
    pointer-events: none; z-index: 3;
    background: repeating-linear-gradient(
      90deg,
      #FF6B00 0px, #FF6B00 8px,
      transparent 8px, transparent 14px
    );
    opacity: 0.35;
  }

  /* Bottom-left X mark */
  #about .ag-x-bl {
    position: absolute;
    bottom: -14px; left: -14px;
    width: 16px; height: 16px;
    pointer-events: none; z-index: 3;
    border: 1px solid #FF6B00;
    opacity: 0.3;
    display: flex; align-items: center; justify-content: center;
  }
  #about .ag-x-bl::before {
    content: '\\00d7';
    font-family: var(--font-mono, monospace);
    font-size: 10px; color: #FF6B00; line-height: 1;
  }

  /* Top-right X mark */
  #about .ag-x-tr {
    position: absolute;
    top: -14px; right: -14px;
    width: 16px; height: 16px;
    pointer-events: none; z-index: 3;
    border: 1px solid #FF6B00;
    opacity: 0.25;
    display: flex; align-items: center; justify-content: center;
  }
  #about .ag-x-tr::before {
    content: '\\00d7';
    font-family: var(--font-mono, monospace);
    font-size: 10px; color: #FF6B00; line-height: 1;
  }

  /* Left diamond chain */
  #about .ag-diamonds-l {
    position: absolute;
    bottom: 50px; left: -10px;
    pointer-events: none; z-index: 3;
    font-family: var(--font-mono, monospace);
    font-size: 7px; letter-spacing: 2px;
    writing-mode: vertical-rl;
    color: #FF6B00; opacity: 0.25;
  }

  /* Right diamond chain */
  #about .ag-diamonds-r {
    position: absolute;
    top: 50px; right: -10px;
    pointer-events: none; z-index: 3;
    font-family: var(--font-mono, monospace);
    font-size: 7px; letter-spacing: 2px;
    writing-mode: vertical-rl;
    color: #FF6B00; opacity: 0.2;
  }

  /* ═══════════════════════════════════════
     BOTTOM STATUS READOUT
     ═══════════════════════════════════════ */
  #about .about-readout {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 28px;
    padding-top: 16px;
    border-top: 1px solid rgba(42, 37, 32, 0.06);
    position: relative;
    z-index: 1;
  }

  #about .readout-tag {
    font-family: var(--font-mono, monospace);
    font-size: 8px;
    font-weight: 600;
    letter-spacing: 0.15em;
    color: #FF6B00;
    opacity: 0.5;
  }

  #about .readout-sep {
    width: 1px;
    height: 10px;
    background: rgba(42, 37, 32, 0.15);
  }

  #about .readout-dots {
    display: flex;
    gap: 3px;
  }

  #about .readout-dots span {
    width: 3px; height: 3px; border-radius: 50%;
    background: #FF6B00;
  }
  #about .readout-dots span:nth-child(1) { opacity: 0.6; }
  #about .readout-dots span:nth-child(2) { opacity: 0.4; }
  #about .readout-dots span:nth-child(3) { opacity: 0.2; }

  #about .readout-line {
    flex: 1;
    height: 1px;
    background: repeating-linear-gradient(
      90deg,
      rgba(255, 107, 0, 0.2) 0px,
      rgba(255, 107, 0, 0.2) 4px,
      transparent 4px,
      transparent 8px
    );
  }

  #about .readout-status {
    font-family: var(--font-mono, monospace);
    font-size: 8px;
    letter-spacing: 0.12em;
    color: rgba(42, 37, 32, 0.3);
  }

  /* ═══════════════════════════════════════
     PREMIUM AMBIENT BACKGROUND
     ═══════════════════════════════════════ */
  #about .about-ambient {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
  }

  /* Soft warm pool — center of section, fades to nothing before edges */
  #about .about-amb-glow-1 {
    position: absolute;
    top: 15%;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 70%;
    background: radial-gradient(
      ellipse at 55% 45%,
      rgba(255, 140, 50, 0.12) 0%,
      rgba(255, 107, 0, 0.05) 30%,
      transparent 60%
    );
    filter: blur(80px);
  }

  /* Secondary warm accent — offset to upper-right, soft */
  #about .about-amb-glow-2 {
    position: absolute;
    top: 10%;
    right: 5%;
    width: 45%;
    height: 50%;
    background: radial-gradient(
      ellipse at center,
      rgba(200, 160, 120, 0.1) 0%,
      rgba(180, 150, 110, 0.04) 35%,
      transparent 60%
    );
    filter: blur(70px);
  }

  /* Scan line texture — very faint tech feel */
  #about .about-amb-scan {
    position: absolute;
    inset: 5% 0;
    background: repeating-linear-gradient(
      0deg,
      transparent 0px,
      transparent 4px,
      rgba(42, 37, 32, 0.012) 4px,
      rgba(42, 37, 32, 0.012) 5px
    );
  }

  /* ═══════════════════════════════════════
     MOBILE
     ═══════════════════════════════════════ */
  @media (max-width: 820px) {
    #about {
      min-height: auto !important;
      padding: 60px 16px !important;
    }

    /* Hide glyphs on mobile */
    #about .ag-dots-top,
    #about .ag-dots-bottom,
    #about .ag-bar-tl,
    #about .ag-bar-tr,
    #about .ag-chevrons-l,
    #about .ag-chevrons-r,
    #about .ag-dash-bot,
    #about .ag-x-bl,
    #about .ag-x-tr,
    #about .ag-diamonds-l,
    #about .ag-diamonds-r {
      display: none;
    }

    /* Reduce animation durations for faster mobile experience */
    #about .about-card {
      padding: 24px;
    }

    #about .about-inner {
      max-width: 100%;
    }

    #about .semantic-block {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    #about .side-rail {
      text-align: left;
      border-right: none;
      border-left: 1px solid rgba(255, 107, 0, 0.2);
      padding-right: 0;
      padding-left: 12px;
    }

    #about .block-content {
      max-width: 100%;
    }

    #about .goal-block {
      margin-top: 24px;
      padding-left: 16px;
      border-left: 2px solid var(--primary-color, #FF6B00);
      background: linear-gradient(90deg, rgba(255, 107, 0, 0.03) 0%, transparent 100%);
      padding-top: 12px;
      padding-bottom: 12px;
      border-radius: 0 4px 4px 0;
    }

    #about .goal-block p {
      font-size: 14px;
      line-height: 1.6;
    }

    /* Adjust typography for smaller screens */
    #about .about-card h2 {
      font-size: clamp(1.5rem, 5vw, 2rem);
      margin-bottom: 20px;
      padding-bottom: 12px;
    }

    #about .competency-chips {
      gap: 6px;
      margin-bottom: 24px;
      padding-bottom: 16px;
    }

    #about .comp-chip {
      font-size: 10px;
      padding: 5px 10px;
    }

    #about .inline-header {
      font-size: 9px;
    }

    #about .about-inner p {
      font-size: 14px;
      line-height: 1.6;
    }

    #about .readout-tag {
      font-size: 7px;
    }

    #about .readout-dots span {
      width: 2px;
      height: 2px;
    }
  }
`;

export default About;