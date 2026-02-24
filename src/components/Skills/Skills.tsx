import React, { useEffect, useRef, useState } from 'react';
import gsap from '../../utils/gsap';
import { skills as skillsData } from '../../data/skills';

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const isMobileInitial = typeof window !== 'undefined' && window.innerWidth <= 820;
    return {
      core: true,
      proficient: !isMobileInitial,
      familiar: !isMobileInitial
    };
  });

  const isAllExpanded = expandedGroups.core && expandedGroups.proficient && expandedGroups.familiar;

  const toggleGroup = (tier: string) => {
    setExpandedGroups(prev => ({
      ...prev,
      [tier]: !prev[tier]
    }));
  };

  const handleShowAll = () => {
    setExpandedGroups({
      core: true,
      proficient: true,
      familiar: true
    });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const bgTitle = section.querySelector<HTMLElement>('.skills-wp-bg');
    const title = section.querySelector<HTMLElement>('.skills-wp-title');
    const starEl = section.querySelector<HTMLElement>('.skills-star-bloom');
    const card = section.querySelector<HTMLElement>('.skills-card');
    const skills = section.querySelectorAll<HTMLElement>('.skill');

    /* =====================================================
       1️⃣ RESTING (AMBIENT) STATE — ALWAYS PRESENT
       ===================================================== */
    gsap.set(bgTitle, {
      opacity: 0.06,
      scale: 1,
      filter: 'blur(2px)',
    });

    gsap.set(title, {
      opacity: 0.08,
      scale: 1,
      filter: 'blur(1.5px)',
    });

    gsap.set(starEl, {
      opacity: 0,
      scale: 1,
    });

    gsap.set(card, {
      opacity: 0,
      y: 20, // Reduced from 40 → 20
    });

    gsap.set(skills, {
      opacity: 0,
      y: 10, // Reduced from 16 → 10
    });

    /* =====================================================
       Reduced motion — reveal immediately
       ===================================================== */
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(card, { opacity: 1, y: 0 });
      gsap.set(skills, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // MOBILE FIX: Detect viewport size
      const isMobile = window.innerWidth <= 820;
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isMobile ? 'top 80%' : 'top 70%', // Trigger earlier!
          once: true,
        },
      });

      /* =====================================================
         2️⃣ WALLPAPER LIFTS INTO IDENTITY
         ===================================================== */
      tl.to(bgTitle, {
        opacity: 0.4,
        scale: 1.04,
        filter: 'blur(0px)',
        duration: isMobile ? 0.6 : 0.9,
        ease: 'power2.out',
      }, 0);

      tl.to(title, {
        opacity: 0.75,
        scale: 1.02,
        filter: 'blur(0px)',
        duration: isMobile ? 0.5 : 0.8,
        ease: 'power2.out',
      }, isMobile ? 0.1 : 0.1);

      /* =====================================================
         3️⃣ STAR BLOOM — SPECULAR COMPLETION
         ===================================================== */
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

      /* =====================================================
         4️⃣ WALLPAPER DEMOTES TO AMBIENT DEPTH
         ===================================================== */
      tl.to(bgTitle, {
        opacity: 0.06,
        scale: 1,
        filter: 'blur(2px)',
        duration: isMobile ? 0.5 : 0.8,
        ease: 'power2.inOut',
      }, isMobile ? 0.4 : 0.55);

      tl.to(title, {
        opacity: 0.08,
        scale: 1,
        filter: 'blur(1.5px)',
        duration: isMobile ? 0.5 : 0.8,
        ease: 'power2.inOut',
      }, isMobile ? 0.4 : 0.55);

      /* =====================================================
         5️⃣ CONTENT ENTERS — PRIMARY FOCUS
         ===================================================== */
      tl.to(card, {
        opacity: 1,
        y: 0,
        duration: isMobile ? 0.6 : 0.8,
        ease: 'power3.out',
      }, isMobile ? 0.5 : 0.6);

      tl.to(skills, {
        opacity: 1,
        y: 0,
        duration: isMobile ? 0.5 : 0.5,
        stagger: 0.035,
        ease: 'power2.out',
      }, isMobile ? 0.6 : 0.75);

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="no-parallax"
      style={{
        position: 'relative',
        width: '100%',
        // MOBILE FIX: Auto height on mobile, 100vh on desktop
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
      <style>{`
        /* === WALLPAPER LAYER === */
        #skills .skills-wp-layer {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          /* MOBILE FIX: Constrain wallpaper height on mobile */
          height: 100%;
          max-height: 600px;
        }

        @media (min-width: 821px) {
          #skills .skills-wp-layer {
            max-height: none;
            height: 100vh;
          }
        }

        #skills .skills-wp-bg {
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

        #skills .skills-wp-title {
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

        /* === STAR BLOOM === */
        #skills .skills-star-bloom {
          position: absolute;
          inset: -20%;
          background: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.85) 0%,
            rgba(255, 255, 255, 0.35) 18%,
            rgba(200, 240, 255, 0.12) 42%,
            transparent 70%
          );
          filter: blur(3px);
          mix-blend-mode: soft-light;
        }

        /* === CONTENT WRAPPER === */
        #skills .skills-content-wrapper {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* === CONTENT CARD === */
        #skills .skills-card {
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
          border-radius: 12px;
          border: 1px solid rgba(42, 37, 32, 0.08);
          box-shadow:
            0 25px 70px -20px rgba(42, 37, 32, 0.12),
            0 0 50px -10px rgba(255, 140, 50, 0.08),
            0 0 100px -20px rgba(255, 107, 0, 0.06),
            0 0 160px -30px rgba(200, 160, 120, 0.05);
          backdrop-filter: blur(16px);
          overflow: hidden;
        }

        /* Inner glow: warm orange — upper right */
        #skills .sk-card-glow-1 {
          position: absolute;
          top: -20px;
          right: -20px;
          width: 200px;
          height: 180px;
          background: radial-gradient(
            ellipse at 70% 30%,
            rgba(255, 140, 50, 0.12) 0%,
            rgba(255, 107, 0, 0.05) 35%,
            transparent 65%
          );
          filter: blur(40px);
          pointer-events: none;
          z-index: 0;
        }

        /* Inner glow: warm cream — lower left */
        #skills .sk-card-glow-2 {
          position: absolute;
          bottom: -15px;
          left: -15px;
          width: 180px;
          height: 160px;
          background: radial-gradient(
            ellipse at 30% 70%,
            rgba(200, 160, 120, 0.1) 0%,
            rgba(180, 150, 110, 0.04) 35%,
            transparent 65%
          );
          filter: blur(35px);
          pointer-events: none;
          z-index: 0;
        }

        /* Inner glow: soft center warmth */
        #skills .sk-card-glow-center {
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

        /* Corner bracket — top-left */
        #skills .skills-card::before {
          content: '';
          position: absolute;
          top: -1px;
          left: -1px;
          width: 32px;
          height: 32px;
          border-top: 2px solid #FF6B00;
          border-left: 2px solid #FF6B00;
          border-radius: 12px 0 0 0;
          pointer-events: none;
          z-index: 2;
        }

        /* Corner bracket — bottom-right */
        #skills .skills-card::after {
          content: '';
          position: absolute;
          bottom: -1px;
          right: -1px;
          width: 32px;
          height: 32px;
          border-bottom: 2px solid #FF6B00;
          border-right: 2px solid #FF6B00;
          border-radius: 0 0 12px 0;
          pointer-events: none;
          z-index: 2;
        }

        /* Tech grid inside card */
        #skills .skills-card-grid {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image:
            linear-gradient(rgba(42, 37, 32, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(42, 37, 32, 0.025) 1px, transparent 1px);
          background-size: 40px 40px;
          border-radius: 12px;
        }

        /* Section label */
        #skills .section-label {
          display: block;
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          letter-spacing: 0.15em;
          color: #FF6B00;
          margin-bottom: 8px;
          opacity: 0.7;
          position: relative;
          z-index: 1;
        }

        #skills .skills-card h2 {
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: clamp(1.7rem, 3vw, 2.2rem);
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin: 0 0 24px 0;
          background: linear-gradient(
            180deg,
            #333333 0%,
            #4A4440 40%,
            #6B5E54 70%,
            #8A8078 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 2px 3px rgba(42, 37, 32, 0.1));
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255, 107, 0, 0.15);
          position: relative;
          z-index: 1;
        }

        /* === GROUPING === */
        #skills .skills-group {
          margin-bottom: 36px;
          position: relative;
          z-index: 1;
          padding-left: 16px;
          border-left: 1px dashed rgba(255, 107, 0, 0.15);
        }

        #skills .skills-group:last-child {
          margin-bottom: 0;
        }

        #skills .skills-group-header {
          cursor: pointer;
          display: inline-block;
          margin-bottom: 6px;
          user-select: none;
        }

        #skills .skills-group h3 {
          font-family: var(--font-mono, monospace);
          font-size: 0.95rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #333333;
          margin: 0;
          display: flex;
          align-items: center;
          transition: color 0.2s ease;
        }

        #skills .skills-group-header:hover h3 {
          color: #FF6B00;
        }

        #skills .collapse-icon {
          display: inline-block;
          margin-right: 8px;
          font-size: 0.95em;
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        #skills .skills-group h3[data-tier="core"] .collapse-icon {
          color: #FF6B00;
        }
        #skills .skills-group h3[data-tier="proficient"] .collapse-icon {
          color: #CC5500;
        }
        #skills .skills-group h3[data-tier="familiar"] .collapse-icon {
          color: rgba(255, 107, 0, 0.5);
        }

        #skills .skills-group h3.expanded .collapse-icon {
          transform: rotate(90deg);
        }

        #skills .skills-group-content {
          animation: slideDown 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          transform-origin: top;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        #skills .skills-group p {
          font-size: 0.9rem;
          color: #8A8078;
          margin-bottom: 14px;
          max-width: 520px;
          margin-top: 8px;
        }

        #skills .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        /* === BASE SKILL BADGE === */
        #skills .skill {
          display: inline-block;
          padding: 10px 18px;
          padding-left: 16px;
          font-size: 0.95rem;
          border-radius: 4px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-family: var(--font-mono, monospace);
          letter-spacing: 0.02em;
          color: #4A4440;
          background: rgba(229, 221, 213, 0.5);
          border: 1px solid rgba(42, 37, 32, 0.1);
        }

        /* CORE — Thick Accent */
        #skills .skill[data-tier="core"] {
          border-left: 3px solid #FF6B00;
          padding-left: 15px;
          color: #333333;
        }

        #skills .skill[data-tier="core"]:hover {
          color: #FFFFFF;
          background: rgba(255, 107, 0, 0.9);
          border-left-color: #CC5500;
          transform: translateX(2px);
          box-shadow: 
            -3px 0 0 0 #CC5500,
            0 4px 12px rgba(255, 107, 0, 0.3);
        }

        /* PROFICIENT — Medium Accent */
        #skills .skill[data-tier="proficient"] {
          border-left: 2px solid rgba(255, 107, 0, 0.5);
          color: #4A4440;
        }

        #skills .skill[data-tier="proficient"]:hover {
          color: #FFFFFF;
          background: rgba(255, 107, 0, 0.75);
          border-left-color: rgba(255, 107, 0, 0.8);
          transform: translateX(2px);
          box-shadow: 
            -2px 0 0 0 rgba(255, 107, 0, 0.5),
            0 3px 10px rgba(255, 107, 0, 0.2);
        }

        /* FAMILIAR — Thin Accent */
        #skills .skill[data-tier="familiar"] {
          border-left: 1px dashed rgba(255, 107, 0, 0.3);
          color: #6B5E54;
        }

        #skills .skill[data-tier="familiar"]:hover {
          color: #FFFFFF;
          background: rgba(255, 107, 0, 0.65);
          border-left-color: rgba(255, 107, 0, 0.5);
          border-left-style: solid;
          transform: translateX(1px);
          box-shadow: 
            -1px 0 0 0 rgba(255, 107, 0, 0.3),
            0 2px 8px rgba(255, 107, 0, 0.15);
        }

        /* === BOTTOM STATUS READOUT === */
        #skills .card-status {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 32px;
          padding-top: 16px;
          border-top: 1px solid rgba(42, 37, 32, 0.06);
          position: relative;
          z-index: 1;
        }

        #skills .card-status__text {
          font-family: var(--font-mono, monospace);
          font-size: 9px;
          letter-spacing: 0.12em;
          color: rgba(42, 37, 32, 0.3);
          text-transform: uppercase;
        }

        #skills .card-status__dots {
          display: flex;
          gap: 4px;
        }

        #skills .card-status__dots span {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #FF6B00;
        }

        #skills .card-status__dots span:nth-child(1) { opacity: 0.8; }
        #skills .card-status__dots span:nth-child(2) { opacity: 0.5; }
        #skills .card-status__dots span:nth-child(3) { opacity: 0.25; }

        #skills .card-status__line {
          flex: 1;
          height: 1px;
          background: repeating-linear-gradient(
            90deg,
            rgba(42, 37, 32, 0.12) 0px,
            rgba(42, 37, 32, 0.12) 6px,
            transparent 6px,
            transparent 12px
          );
        }

        /* ═══════════════════════════════════════
           PREMIUM AMBIENT BACKGROUND
           ═══════════════════════════════════════ */
        #skills .skills-ambient {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        /* Soft warm pool — center of section */
        #skills .skills-amb-glow-1 {
          position: absolute;
          top: 15%;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 70%;
          background: radial-gradient(
            ellipse at 45% 50%,
            rgba(255, 140, 50, 0.12) 0%,
            rgba(255, 107, 0, 0.05) 30%,
            transparent 60%
          );
          filter: blur(80px);
        }

        /* Secondary warm accent — offset to lower-left */
        #skills .skills-amb-glow-2 {
          position: absolute;
          bottom: 10%;
          left: 8%;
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
        #skills .skills-amb-scan {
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

        /* === SHOW ALL BUTTON === */
        #skills .show-all-container {
          margin-top: 24px;
          display: flex;
          justify-content: center;
          position: relative;
          z-index: 10;
        }

        #skills .show-all-btn {
          font-family: var(--font-mono, monospace);
          font-size: 11px;
          letter-spacing: 0.1em;
          color: #FF6B00;
          background: rgba(255, 107, 0, 0.05);
          border: 1px dashed rgba(255, 107, 0, 0.3);
          padding: 8px 18px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
        }

        #skills .show-all-btn:hover {
          background: rgba(255, 107, 0, 0.1);
          border-color: #FF6B00;
          color: #CC5500;
          box-shadow: 0 0 10px rgba(255, 107, 0, 0.2);
        }

        @media (max-width: 820px) {
          #skills {
            min-height: auto !important;
            padding: 60px 16px !important;
          }

          #skills .skills-group {
            padding-left: 12px;
          }

          #skills .skill[data-tier="core"] {
            padding: 10px 18px;
            padding-left: 14px;
          }

          #skills .skill[data-tier="proficient"] {
            padding: 9px 16px;
          }

          #skills .skill[data-tier="familiar"] {
            padding: 8px 14px;
          }

          #skills .card-status {
            display: none;
          }
        }
      `}</style>

      {/* ── Premium ambient background layers ── */}
      <div className="skills-ambient" aria-hidden="true">
        <div className="skills-amb-glow-1" />
        <div className="skills-amb-glow-2" />
        <div className="skills-amb-scan" />
      </div>

      {/* Wallpaper */}
      <div className="skills-wp-layer" aria-hidden="true">
        <div className="skills-wp-bg">SKILLS</div>
        <div className="skills-wp-title">SKILLS</div>
        <div className="skills-star-bloom" />
      </div>

      {/* Content wrapper */}
      <div className="skills-content-wrapper">
        <div className="skills-card">
          {/* Inner ambient glows */}
        <div className="sk-card-glow-1" aria-hidden="true" />
        <div className="sk-card-glow-2" aria-hidden="true" />
        <div className="sk-card-glow-center" aria-hidden="true" />

        {/* Tech grid overlay inside card */}
        <div className="skills-card-grid" aria-hidden="true" />

        <span className="section-label">// SKILLS</span>
        <h2>Skills &amp; Technologies</h2>

        {skillsData.map((group) => {
          const isExpanded = expandedGroups[group.tier];
          return (
            <div key={group.tier} className="skills-group">
              <div 
                className="skills-group-header" 
                onClick={() => toggleGroup(group.tier)}
                role="button"
                aria-expanded={isExpanded}
              >
                <h3 data-tier={group.tier} className={isExpanded ? 'expanded' : ''}>
                  <span className="collapse-icon">&#x25B8;</span>
                  {group.title} ({group.items.length})
                </h3>
              </div>
              
              {isExpanded && (
                <div className="skills-group-content">
                  <p>{group.description}</p>
                  <div className="skills-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill" data-tier={group.tier}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {/* Show All Button (Cyberpunk Style) */}
        {!isAllExpanded && (
          <div className="show-all-container">
            <button className="show-all-btn" onClick={handleShowAll} aria-label="Expand all skills">
              [+] Show All Skills
            </button>
          </div>
        )}

        {/* Bottom status readout */}
        <div className="card-status" aria-hidden="true">
          <span className="card-status__text">SYSTEM // LOADED</span>
          <div className="card-status__dots">
            <span /><span /><span />
          </div>
          <div className="card-status__line" />
        </div>
      </div>
    </div>
  </section>
  );
};

export default Skills;