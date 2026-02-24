import React, { useEffect, useRef } from 'react';
import gsap from '../../utils/gsap';
import { experience as experienceData } from '../../data/experience';

const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const bgTitle = section.querySelector<HTMLElement>('.exp-wp-bg');
    const title = section.querySelector<HTMLElement>('.exp-wp-title');
    const starEl = section.querySelector<HTMLElement>('.exp-star-bloom');
    const card = section.querySelector<HTMLElement>('.exp-card');
    const timelineItems = section.querySelectorAll<HTMLElement>('.exp-timeline-item');

    // === INITIAL AMBIENT STATE ===
    gsap.set(bgTitle, { opacity: 0.06, scale: 1, filter: 'blur(2px)' });
    gsap.set(title, { opacity: 0.08, scale: 1, filter: 'blur(1.5px)' });
    gsap.set(starEl, { opacity: 0, scale: 1 });
    gsap.set(card, { opacity: 0, y: 40 });
    gsap.set(timelineItems, { opacity: 0, y: 24 });

    // Reduced motion
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(card, { opacity: 1, y: 0 });
      gsap.set(timelineItems, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // MOBILE FIX: Detect viewport
      const isMobile = window.innerWidth <= 820;
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isMobile ? 'top 85%' : (window.innerHeight > 900 ? 'top 60%' : 'top 50%'),
          once: true,
        },
      });

      // Phase 1: Wallpaper lifts
      tl.to(bgTitle, {
        opacity: 0.4,
        scale: 1.04,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power2.out',
      }, 0);

      tl.to(title, {
        opacity: 0.75,
        scale: 1.02,
        filter: 'blur(0px)',
        duration: 0.8,
        ease: 'power2.out',
      }, 0.1);

      // Phase 2: Star bloom
      tl.to(starEl, {
        opacity: 0.45,
        scale: 1.08,
        duration: 0.15,
        ease: 'power2.out',
      }, 0.35);

      tl.to(starEl, {
        opacity: 0,
        scale: 1.15,
        duration: 0.6,
        ease: 'power1.out',
      }, 0.5);

      // Phase 3: Wallpaper demotes
      tl.to(bgTitle, {
        opacity: 0.06,
        scale: 1,
        filter: 'blur(2px)',
        duration: 0.8,
        ease: 'power2.inOut',
      }, 0.55);

      tl.to(title, {
        opacity: 0.08,
        scale: 1,
        filter: 'blur(1.5px)',
        duration: 0.8,
        ease: 'power2.inOut',
      }, 0.55);

      // Phase 4: Content enters
      tl.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, 0.6);

      // Phase 5: Timeline items stagger
      tl.to(timelineItems, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
      }, 0.75);

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="no-parallax"
      aria-labelledby="experience-heading"
      style={{
        position: 'relative',
        width: '100%',
        // MOBILE FIX: Auto height on mobile
        minHeight: window.innerWidth <= 820 ? 'auto' : '100vh',
        background: 'transparent',
        overflow: 'visible',
        paddingTop: 'clamp(60px, 8vh, 100px)',
        paddingBottom: 'clamp(60px, 8vh, 100px)',
      }}
    >
      <style>{`
        /* === WALLPAPER LAYER === */
        #experience .exp-wp-layer {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          height: 100%;
          max-height: 600px;
        }

        @media (min-width: 821px) {
          #experience .exp-wp-layer {
            max-height: none;
            height: 100vh;
          }
        }

        /* Background title */
        #experience .exp-wp-bg {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--font-mono, monospace);
          font-size: clamp(70px, 12vw, 280px);
          font-weight: 800;
          color: rgba(255, 107, 0, 0.35);
          letter-spacing: -4px;
          white-space: nowrap;
          pointer-events: none;
          user-select: none;
        }

        /* Main title */
        #experience .exp-wp-title {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: var(--font-mono, monospace);
          font-size: clamp(55px, 10vw, 220px);
          font-weight: 700;
          color: #FF6B00;
          letter-spacing: -2px;
          white-space: nowrap;
          pointer-events: none;
          user-select: none;
        }

        /* Star bloom */
        #experience .exp-star-bloom {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120%;
          height: 80%;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.85) 0%,
            rgba(255, 255, 255, 0.35) 18%,
            rgba(200, 240, 255, 0.12) 42%,
            transparent 70%
          );
          filter: blur(3px);
          mix-blend-mode: soft-light;
          pointer-events: none;
        }

        /* === CONTENT WRAPPER === */
        #experience .exp-content-wrapper {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          padding: 0 24px;
        }

        @media (min-width: 821px) {
          #experience .exp-content-wrapper {
            padding-top: calc(40vh - 150px);
          }
        }

        /* === CONTENT CARD === */
        #experience .exp-card {
          position: relative;
          padding: clamp(32px, 6vw, 56px);
          background: linear-gradient(
            165deg,
            rgba(40, 37, 34, 0.97) 0%,
            rgba(35, 32, 29, 0.96) 40%,
            rgba(38, 35, 32, 0.95) 70%,
            rgba(32, 29, 26, 0.94) 100%
          );
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          box-shadow:
            0 25px 70px -20px rgba(0, 0, 0, 0.5),
            0 0 50px -10px rgba(255, 107, 0, 0.1),
            0 0 100px -20px rgba(255, 107, 0, 0.07),
            0 0 160px -30px rgba(255, 140, 50, 0.04),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(16px);
          overflow: visible;
        }

        /* Inner glow: bright orange — upper right */
        #experience .exp-card-glow-1 {
          position: absolute;
          top: -25px;
          right: -25px;
          width: 240px;
          height: 220px;
          background: radial-gradient(
            ellipse at 70% 30%,
            rgba(255, 107, 0, 0.15) 0%,
            rgba(255, 140, 50, 0.06) 35%,
            transparent 65%
          );
          filter: blur(45px);
          pointer-events: none;
          z-index: 0;
        }

        /* Inner glow: warm amber — lower left */
        #experience .exp-card-glow-2 {
          position: absolute;
          bottom: -20px;
          left: -20px;
          width: 200px;
          height: 180px;
          background: radial-gradient(
            ellipse at 30% 70%,
            rgba(255, 140, 50, 0.12) 0%,
            rgba(200, 120, 60, 0.05) 35%,
            transparent 65%
          );
          filter: blur(40px);
          pointer-events: none;
          z-index: 0;
        }

        /* Inner glow: soft center ember */
        #experience .exp-card-glow-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80%;
          height: 60%;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 140, 50, 0.08) 0%,
            transparent 50%
          );
          filter: blur(55px);
          pointer-events: none;
          z-index: 0;
        }

        /* Corner bracket — top-left */
        #experience .exp-card::before {
          content: '';
          position: absolute;
          top: -1px;
          left: -1px;
          width: 28px;
          height: 28px;
          border-top: 2px solid #FF6B00;
          border-left: 2px solid #FF6B00;
          border-radius: 8px 0 0 0;
          pointer-events: none;
          z-index: 2;
        }

        /* Corner bracket — bottom-right */
        #experience .exp-card::after {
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

        /* Section label */
        #experience .exp-section-label {
          display: block;
          font-family: var(--font-mono, monospace);
          font-size: 9px;
          letter-spacing: 0.15em;
          color: #FF6B00;
          margin-bottom: 10px;
          opacity: 0.6;
        }

        /* ── GLYPH: Top dot row ── */
        #experience .exp-glyph-dots {
          position: absolute;
          top: -8px;
          left: 36px;
          right: 36px;
          height: 3px;
          pointer-events: none;
          z-index: 3;
          background-image: radial-gradient(
            circle at center,
            #FF6B00 1px,
            transparent 1px
          );
          background-size: 8px 3px;
          opacity: 0.5;
        }

        /* ── GLYPH: Right chevron stripe ── */
        #experience .exp-glyph-chevrons {
          position: absolute;
          top: 60px;
          right: -12px;
          width: 8px;
          height: 70px;
          pointer-events: none;
          z-index: 3;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        #experience .exp-glyph-chevrons span {
          display: block;
          width: 100%;
          height: 2px;
          background: #FF6B00;
          transform: skewY(-25deg);
        }

        #experience .exp-glyph-chevrons span:nth-child(odd) { opacity: 0.7; }
        #experience .exp-glyph-chevrons span:nth-child(even) { opacity: 0.35; }

        /* ── GLYPH: Bottom dashed line ── */
        #experience .exp-glyph-dash {
          position: absolute;
          bottom: -6px;
          left: 28px;
          width: 50%;
          height: 1px;
          pointer-events: none;
          z-index: 3;
          background: repeating-linear-gradient(
            90deg,
            #FF6B00 0px,
            #FF6B00 8px,
            transparent 8px,
            transparent 14px
          );
          opacity: 0.4;
        }

        /* ── GLYPH: Bottom-right X mark ── */
        #experience .exp-glyph-x {
          position: absolute;
          bottom: -14px;
          right: -14px;
          width: 16px;
          height: 16px;
          pointer-events: none;
          z-index: 3;
          border: 1px solid #FF6B00;
          opacity: 0.35;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        #experience .exp-glyph-x::before {
          content: '\u00d7';
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          color: #FF6B00;
          line-height: 1;
        }

        /* ── GLYPH: Left diamond chain ── */
        #experience .exp-glyph-diamonds {
          position: absolute;
          top: 80px;
          left: -10px;
          pointer-events: none;
          z-index: 3;
          font-family: var(--font-mono, monospace);
          font-size: 7px;
          letter-spacing: 2px;
          writing-mode: vertical-rl;
          color: #FF6B00;
          opacity: 0.3;
        }

        /* ── GLYPH: Top-right status bar ── */
        #experience .exp-glyph-bar {
          position: absolute;
          top: -6px;
          right: 50px;
          width: 36px;
          height: 4px;
          pointer-events: none;
          z-index: 3;
          background: #FF6B00;
          opacity: 0.6;
          border-radius: 0 0 2px 2px;
        }

        /* === SECTION HEADER === */
        #experience .exp-heading {
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: clamp(1.7rem, 3vw, 2.2rem);
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin: 0 0 32px 0;
          background: linear-gradient(
            180deg,
            #E8E0D8 0%,
            #C8BFB6 40%,
            #A89F96 70%,
            #8A8078 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35));
          padding-bottom: 16px;
          border-bottom: 1px dashed rgba(255, 107, 0, 0.25);
        }

        /* === TIMELINE === */
        #experience .exp-timeline {
          position: relative;
          padding-left: 28px;
        }

        /* Vertical line */
        #experience .exp-timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: linear-gradient(
            180deg,
            rgba(255, 107, 0, 0.5) 0%,
            rgba(255, 107, 0, 0.2) 50%,
            rgba(255, 107, 0, 0.05) 100%
          );
          border-radius: 1px;
        }

        /* === TIMELINE ITEM === */
        #experience .exp-timeline-item {
          position: relative;
          margin-bottom: 32px;
          padding: 24px 28px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          transition:
            transform 0.3s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        #experience .exp-timeline-item:last-child {
          margin-bottom: 0;
        }

        #experience .exp-timeline-item:hover {
          transform: translateX(4px);
          border-color: rgba(255, 107, 0, 0.2);
          box-shadow: 0 8px 32px -12px rgba(0, 0, 0, 0.4);
        }

        /* Timeline dot */
        #experience .exp-timeline-item::before {
          content: '';
          position: absolute;
          left: -34px;
          top: 28px;
          width: 10px;
          height: 10px;
          background: #262320;
          border: 2px solid rgba(255, 107, 0, 0.5);
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        #experience .exp-timeline-item:hover::before {
          background: #FF6B00;
          border-color: #FF6B00;
          box-shadow: 0 0 12px rgba(255, 107, 0, 0.5);
        }

        /* Connector line */
        #experience .exp-timeline-item::after {
          content: '';
          position: absolute;
          left: -24px;
          top: 32px;
          width: 18px;
          height: 2px;
          background: rgba(255, 107, 0, 0.2);
          transition: background 0.3s ease;
        }

        #experience .exp-timeline-item:hover::after {
          background: rgba(255, 107, 0, 0.45);
        }

        /* === TIMELINE HEADER === */
        #experience .exp-item-header {
          margin-bottom: 16px;
        }

        #experience .exp-role {
          font-family: var(--font-mono, monospace);
          font-size: clamp(1rem, 2vw, 1.2rem);
          font-weight: 600;
          color: #E8E0D8;
          margin: 0 0 8px 0;
        }

        #experience .exp-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono, monospace);
          font-size: 12px;
        }

        #experience .exp-company {
          color: #FF6B00;
          font-weight: 500;
        }

        #experience .exp-date {
          color: rgba(200, 190, 180, 0.6);
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        #experience .exp-separator {
          width: 4px;
          height: 4px;
          background: rgba(255, 107, 0, 0.35);
          border-radius: 50%;
        }

        /* === HIGHLIGHTS === */
        #experience .exp-highlights {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        #experience .exp-highlights li {
          position: relative;
          padding-left: 20px;
          margin-bottom: 10px;
          font-size: 14px;
          line-height: 1.6;
          color: rgba(200, 190, 180, 0.8);
        }

        #experience .exp-highlights li:last-child {
          margin-bottom: 0;
        }

        #experience .exp-highlights li::before {
          content: '\\25B9';
          position: absolute;
          left: 0;
          color: rgba(255, 107, 0, 0.6);
          font-size: 12px;
        }

        /* === MOBILE === */
        @media (max-width: 820px) {
          #experience {
            min-height: auto !important;
            padding: 60px 16px !important;
          }

          #experience .exp-content-wrapper {
            padding-top: 0 !important;
          }

          #experience .exp-card {
            padding: clamp(24px, 5vw, 36px);
          }

          #experience .exp-timeline {
            padding-left: 20px;
          }

          #experience .exp-timeline-item {
            padding: 20px;
          }

          #experience .exp-timeline-item::before {
            left: -26px;
            width: 8px;
            height: 8px;
          }

          #experience .exp-timeline-item::after {
            left: -18px;
            width: 12px;
          }

          #experience .exp-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 6px;
          }

          #experience .exp-separator {
            display: none;
          }

          #experience .exp-glyph-dots,
          #experience .exp-glyph-chevrons,
          #experience .exp-glyph-dash,
          #experience .exp-glyph-x,
          #experience .exp-glyph-diamonds,
          #experience .exp-glyph-bar {
            display: none;
          }
        }

        @media (max-width: 480px) {
          #experience .exp-timeline {
            padding-left: 0;
          }

          #experience .exp-timeline::before,
          #experience .exp-timeline-item::before,
          #experience .exp-timeline-item::after {
            display: none;
          }

          #experience .exp-timeline-item {
            border-left: 3px solid rgba(255, 107, 0, 0.3);
            border-radius: 0 8px 8px 0;
          }

          #experience .exp-timeline-item:hover {
            border-left-color: #FF6B00;
          }
        }
      `}</style>

      {/* Wallpaper layer */}
      <div className="exp-wp-layer" aria-hidden="true">
        <div className="exp-wp-bg">EXPERIENCE</div>
        <div className="exp-wp-title">EXPERIENCE</div>
        <div className="exp-star-bloom" />
      </div>

      {/* Content wrapper */}
      <div className="exp-content-wrapper">
        <div className="exp-card">
          {/* Inner ambient glows */}
          <div className="exp-card-glow-1" aria-hidden="true" />
          <div className="exp-card-glow-2" aria-hidden="true" />
          <div className="exp-card-glow-center" aria-hidden="true" />

          {/* Glyph decorations */}
          <div className="exp-glyph-dots" aria-hidden="true" />
          <div className="exp-glyph-chevrons" aria-hidden="true">
            <span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <div className="exp-glyph-dash" aria-hidden="true" />
          <div className="exp-glyph-x" aria-hidden="true" />
          <div className="exp-glyph-diamonds" aria-hidden="true">{'\u25C7\u25C7\u25C7\u25C7'}</div>
          <div className="exp-glyph-bar" aria-hidden="true" />

          <span className="exp-section-label">// EXPERIENCE</span>
          <h2 id="experience-heading" className="exp-heading">Experience</h2>
          
          <div className="exp-timeline">
            {experienceData.map((item, i) => (
              <article
                key={i}
                className="exp-timeline-item"
                data-index={i}
              >
                <div className="exp-item-header">
                  <h3 className="exp-role">{item.role}</h3>
                  <div className="exp-meta">
                    <span className="exp-company">{item.company}</span>
                    <span className="exp-separator" />
                    <span className="exp-date">
                      {item.start}{item.end ? ` \u2013 ${item.end}` : ' \u2013 Present'}
                    </span>
                  </div>
                </div>
                
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="exp-highlights">
                    {item.highlights.map((highlight: string, idx: number) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;