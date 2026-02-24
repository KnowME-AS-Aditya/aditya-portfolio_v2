// src/components/sections/Projects.tsx

import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from '../../utils/gsap';
import { projects, Project, TYPE_ACCENTS } from '../../data/projects';

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sceneContainerRef = useRef<HTMLDivElement | null>(null);
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [imageLoaded, setImageLoaded] = useState<Record<number, boolean>>({});
  const [showHint, setShowHint] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const currentProject = projects[activeIndex];
  const accentColor = TYPE_ACCENTS[currentProject.type];

  // Preload images
  useEffect(() => {
    projects.forEach((project, index) => {
      const img = new Image();
      img.onload = () => {
        setImageLoaded(prev => ({ ...prev, [index]: true }));
      };
      img.src = project.image;
    });
  }, []);

  // First-visit hint
  useEffect(() => {
    const hasInteracted = sessionStorage.getItem('projects-interacted');
    if (!hasInteracted && isInView) {
      // Show hint after a brief delay
      const timer = setTimeout(() => {
        setShowHint(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  // Mark as interacted when user navigates
  const markAsInteracted = useCallback(() => {
    if (showHint) {
      setShowHint(false);
      sessionStorage.setItem('projects-interacted', 'true');
    }
  }, [showHint]);

  // Section entry animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const bgTitle = section.querySelector<HTMLElement>('.projects-wp-bg');
    const title = section.querySelector<HTMLElement>('.projects-wp-title');
    const starEl = section.querySelector<HTMLElement>('.projects-star-bloom');
    const sceneContainer = sceneContainerRef.current;

    gsap.set(bgTitle, { opacity: 0.06, scale: 1, filter: 'blur(2px)' });
    gsap.set(title, { opacity: 0.08, scale: 1, filter: 'blur(1.5px)' });
    gsap.set(starEl, { opacity: 0, scale: 1 });
    gsap.set(sceneContainer, { opacity: 0, y: 60 });

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(sceneContainer, { opacity: 1, y: 0 });
      setIsInView(true);
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 900;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isMobile ? 'top 85%' : 'top 60%',
          once: true,
          onEnter: () => setIsInView(true),
        },
      });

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

      tl.to(bgTitle, {
        opacity: 0.02,
        scale: 1,
        filter: 'blur(6px)',
        duration: 0.8,
        ease: 'power2.inOut',
      }, 0.55);

      tl.to(title, {
        opacity: 0.03,
        scale: 1,
        filter: 'blur(4px)',
        duration: 0.8,
        ease: 'power2.inOut',
      }, 0.55);

      tl.to(sceneContainer, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
      }, 0.7);

    }, section);

    return () => ctx.revert();
  }, []);

  // Scene transition
  const transitionToScene = useCallback((newIndex: number) => {
    if (isAnimating || newIndex === activeIndex) return;
    if (newIndex < 0 || newIndex >= projects.length) return;

    setIsAnimating(true);
    setActiveIndex(newIndex);
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 600);

  }, [activeIndex, isAnimating]);

  const goNext = useCallback(() => {
    markAsInteracted();
    transitionToScene(activeIndex + 1);
  }, [activeIndex, transitionToScene, markAsInteracted]);

  const goPrev = useCallback(() => {
    markAsInteracted();
    transitionToScene(activeIndex - 1);
  }, [activeIndex, transitionToScene, markAsInteracted]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isInView) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, isInView]);

  // Touch/swipe
  useEffect(() => {
    const container = sceneContainerRef.current;
    if (!container) return;

    let touchStartX = 0;
    let touchStartY = 0;

    const onTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].screenX;
      const touchEndY = e.changedTouches[0].screenY;
      
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;

      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 0) goNext();
        else goPrev();
      }
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchend', onTouchEnd);
    };
  }, [goNext, goPrev]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects-split"
    >
      <style>{splitTheaterStyles}</style>

      {/* === WALLPAPER LAYER === */}
      <div className="projects-wp-layer" aria-hidden="true">
        <div className="projects-wp-bg">PROJECTS</div>
        <div className="projects-wp-title">PROJECTS</div>
        <div className="projects-star-bloom" />
      </div>

      {/* === GHOST TITLE LAYER (Project-specific) === */}
      <div className="ghost-layer" aria-hidden="true">
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={project.id}
              className="ghost-title"
              style={{
                color: TYPE_ACCENTS[project.type],
                opacity: isActive ? 0.04 : 0,
                visibility: isActive ? 'visible' : 'hidden',
                transform: isActive ? 'translateY(0)' : 'translateY(20px)',
              }}
            >
              {project.title.toUpperCase()}
            </div>
          );
        })}
      </div>

      {/* === SCENE CONTAINER === */}
      <div 
        ref={sceneContainerRef}
        className="scene-container"
      >
        {/* === SPLIT THEATER LAYOUT === */}
        <div className="theater-stage">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            const accent = TYPE_ACCENTS[project.type];
            
            return (
              <div
                key={project.id}
                className="theater-scene"
                data-active={isActive}
                style={{
                  opacity: isActive ? 1 : 0,
                  visibility: isActive ? 'visible' : 'hidden',
                  transform: isActive ? 'translateX(0)' : 'translateX(40px)',
                }}
              >
                {isMobile ? (
                  /* ============================================
                     MOBILE: Compact card layout
                     ============================================ */
                  <div
                    className="mob-card"
                    style={{ '--accent': accent, '--accent-shadow': `${accent}40` } as React.CSSProperties}
                  >
                    {/* Inner ambient glows */}
                    <div className="mob-glow-1" aria-hidden="true" />
                    <div className="mob-glow-2" aria-hidden="true" />
                    <div className="mob-glow-center" aria-hidden="true" />

                    {/* Top row: Screenshot (40%) + Title section (60%) */}
                    <div className="mob-top-row">
                      {/* Screenshot with terminal header */}
                      <div className="mob-screenshot">
                        <div className="mob-terminal-header">
                          <div className="terminal-prompt">
                            <span className="prompt-chevron">›</span>
                            <span className="prompt-cmd" style={{ color: accent }}>{project.id}</span>
                            <span className="prompt-cursor">_</span>
                          </div>
                          <span className="status-dot" style={{ background: accent }} />
                        </div>
                        <div className="mob-screenshot-img-wrap">
                          {imageLoaded[index] ? (
                            <img
                              src={project.image}
                              alt={project.imageAlt}
                              className="mob-screenshot-img"
                              loading={index === 0 ? 'eager' : 'lazy'}
                            />
                          ) : (
                            <div className="screenshot-placeholder">
                              <div className="placeholder-pulse" />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Title section */}
                      <div className="mob-title-section">
                        <span className="mob-section-label">// PROJECT.DATA</span>
                        <span
                          className="mob-type-badge"
                          style={{
                            background: `${accent}15`,
                            color: accent,
                            borderColor: `${accent}30`,
                          }}
                        >
                          {project.type.replace('-', ' ')}
                        </span>
                        <h3 className="mob-title">{project.title}</h3>
                        <p className="mob-subtitle">{project.subtitle}</p>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="mob-divider" style={{ background: `${accent}25` }} />

                    {/* Content section */}
                    <div className="mob-content">
                      <p className="mob-summary">{project.summary}</p>

                      {/* Stack tags */}
                      <div className="mob-stack">
                        {project.stack.map((tech, i) => (
                          <span key={i} className="mob-stack-tag">{tech}</span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="mob-links">
                        {project.links?.github && (
                          <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mob-link mob-link--primary"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                            Source
                          </a>
                        )}
                        {project.links?.docs && (
                          <a
                            href={project.links.docs}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mob-link mob-link--secondary"
                          >
                            Docs →
                          </a>
                        )}
                        {!project.links?.github && !project.links?.docs && (
                          <span className="mob-link mob-link--muted">
                            {project.featured ? 'Featured Work' : 'Enterprise Project'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ============================================
                     DESKTOP: Original split theater layout
                     ============================================ */
                  <>
                {/* === LEFT: SCREENSHOT === */}
                <div className="scene-visual">
                  <div 
                    className="screenshot-frame"
                    style={{
                      '--frame-accent': accent,
                    } as React.CSSProperties}
                  >
                    {/* Terminal-style header */}
                    <div className="terminal-header">
                      <div className="terminal-prompt">
                        <span className="prompt-chevron">›</span>
                        <span className="prompt-path">~/projects/</span>
                        <span className="prompt-cmd" style={{ color: accent }}>{project.id}</span>
                        <span className="prompt-cursor">_</span>
                      </div>
                      <div className="terminal-status">
                        <span className="status-dot" style={{ background: accent }} />
                        <span className="status-text">LIVE</span>
                      </div>
                    </div>
                    
                    {/* Screenshot */}
                    <div className="screenshot-container">
                      {imageLoaded[index] ? (
                        <img 
                          src={project.image}
                          alt={project.imageAlt}
                          className="screenshot-img"
                          loading={index === 0 ? 'eager' : 'lazy'}
                        />
                      ) : (
                        <div className="screenshot-placeholder">
                          <div className="placeholder-pulse" />
                        </div>
                      )}
                      
                      {/* Subtle reflection */}
                      <div className="screenshot-reflection" />
                    </div>
                  </div>
                  
                  {/* Floating tech badges */}
                  <div className="floating-badges">
                    {project.stack.slice(0, 3).map((tech, i) => (
                      <span 
                        key={tech}
                        className="floating-badge"
                        style={{
                          animationDelay: `${i * 0.1}s`,
                          '--badge-accent': accent,
                        } as React.CSSProperties}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* === RIGHT: INFO CARD === */}
                <div 
                  className="scene-info"
                  style={{
                    '--accent': accent,
                    '--accent-glow': `${accent}30`,
                    '--accent-shadow': `${accent}33`,
                  } as React.CSSProperties}
                >
                  {/* Inner ambient glows */}
                  <div className="proj-card-glow-1" aria-hidden="true" />
                  <div className="proj-card-glow-2" aria-hidden="true" />
                  <div className="proj-card-glow-center" aria-hidden="true" />

                  {/* Glyph decorations */}
                  <div className="glyph-dots-top" aria-hidden="true" />
                  <div className="glyph-chevrons-right" aria-hidden="true">
                    <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
                  </div>
                  <div className="glyph-dash-bottom" aria-hidden="true" />
                  <div className="glyph-x-mark" aria-hidden="true" />
                  <div className="glyph-diamonds-left" aria-hidden="true">◇◇◇◇◇</div>
                  <div className="glyph-status-bar" aria-hidden="true" />

                  <div className="info-inner">
                    {/* Section label */}
                    <span className="info-section-label">// PROJECT.DATA</span>

                    {/* Type badge */}
                    <span 
                      className="info-type"
                      style={{
                        background: `${accent}15`,
                        color: accent,
                        borderColor: `${accent}30`,
                      }}
                    >
                      {project.type.replace('-', ' ')}
                    </span>

                    {/* Title */}
                    <h3 className="info-title">{project.title}</h3>
                    
                    {/* Subtitle */}
                    <p className="info-subtitle">{project.subtitle}</p>

                    {/* Divider */}
                    <div className="info-divider" style={{ background: `${accent}20` }} />

                    {/* Summary */}
                    <p className="info-summary">{project.summary}</p>

                    {/* Architecture preview */}
                    <div className="info-architecture">
                      <span className="architecture-label">Key Architecture</span>
                      <ul className="architecture-preview">
                        {project.architecture.slice(0, 3).map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Stack */}
                    <div className="info-stack">
                      {project.stack.map((tech, i) => (
                        <span key={i} className="stack-tag">{tech}</span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="info-links">
                      {project.links?.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="info-link info-link--primary"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                          View Source
                        </a>
                      )}
                      {project.links?.docs && (
                        <a
                          href={project.links.docs}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="info-link info-link--secondary"
                        >
                          Documentation →
                        </a>
                      )}
                      {!project.links?.github && !project.links?.docs && (
                        <span className="info-link info-link--muted">
                          {project.featured ? 'Featured Work' : 'Enterprise Project'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* === SIDE ARROWS === */}
        <button
          className={`side-arrow side-arrow--left ${showHint ? 'hint-pulse' : ''}`}
          onClick={goPrev}
          disabled={activeIndex === 0 || isAnimating}
          aria-label="Previous project"
        >
          <svg viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          className={`side-arrow side-arrow--right ${showHint ? 'hint-pulse' : ''}`}
          onClick={goNext}
          disabled={activeIndex === projects.length - 1 || isAnimating}
          aria-label="Next project"
        >
          <svg viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* === PROJECT INITIALS NAV === */}
        <div className="project-nav">
          {projects.map((project, index) => {
            // Get initials from project title (first letter of each word, max 2)
            const initials = project.title
              .split(' ')
              .slice(0, 2)
              .map(word => word[0])
              .join('');
            
            return (
              <button
                key={project.id}
                className={`project-nav-item ${index === activeIndex ? 'active' : ''}`}
                onClick={() => {
                  markAsInteracted();
                  transitionToScene(index);
                }}
                disabled={isAnimating}
                aria-label={`Go to ${project.title}`}
                style={{
                  '--nav-accent': TYPE_ACCENTS[project.type],
                } as React.CSSProperties}
              >
                <span className="nav-initial">{initials}</span>
              </button>
            );
          })}
        </div>

        {/* === COUNTER === */}
        <div className="scene-counter">
          <span className="counter-current" style={{ color: accentColor }}>
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className="counter-divider">/</span>
          <span className="counter-total">
            {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// SPLIT THEATER STYLES
// ============================================================================
const splitTheaterStyles = `
  /* === SECTION BASE === */
  .projects-split {
    --transition-duration: 0.5s;
    --sidebar-width: 60px; /* Space for social/email sidebars */
    
    position: relative;
    width: 100%;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    overflow: hidden;
    padding: 60px 0;
  }

  /* === WALLPAPER LAYER === */
  .projects-split .projects-wp-layer {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    overflow: hidden;
  }

  .projects-split .projects-wp-bg {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono, monospace);
    font-size: clamp(80px, 18vw, 360px);
    font-weight: 800;
    color: rgba(255, 107, 0, 0.35);
    letter-spacing: -8px;
    user-select: none;
  }

  .projects-split .projects-wp-title {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono, monospace);
    font-size: clamp(70px, 15vw, 300px);
    font-weight: 700;
    color: #FF6B00;
    letter-spacing: -4px;
    user-select: none;
  }

  .projects-split .projects-star-bloom {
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
    pointer-events: none;
  }

  /* === GHOST LAYER === */
  .projects-split .ghost-layer {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    overflow: hidden;
  }

  .projects-split .ghost-title {
    position: absolute;
    font-family: var(--font-mono, monospace);
    font-size: clamp(40px, 8vw, 140px);
    font-weight: 800;
    letter-spacing: -4px;
    white-space: nowrap;
    user-select: none;
    text-shadow: 0 0 100px currentColor;
    transition: 
      opacity var(--transition-duration) ease,
      visibility var(--transition-duration) ease,
      transform var(--transition-duration) ease;
  }

  /* === SCENE CONTAINER === */
  .projects-split .scene-container {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: calc(100vw - var(--sidebar-width) * 2 - 40px); /* Account for sidebars + padding */
    margin: 0 auto;
    padding: 0 20px;
    margin-left: calc(var(--sidebar-width) + 20px);
    margin-right: calc(var(--sidebar-width) + 20px);
  }

  /* === THEATER STAGE === */
  .projects-split .theater-stage {
    position: relative;
    width: 100%;
    min-height: 500px;
  }

  .projects-split .theater-scene {
    display: grid;
    grid-template-columns: 1fr 340px; /* Screenshot gets more space, card is compact */
    gap: 24px; /* Reduced gap */
    align-items: start; /* Align to top for better vertical space usage */
    transition: 
      opacity var(--transition-duration) ease,
      visibility var(--transition-duration) ease,
      transform var(--transition-duration) ease;
  }

  .projects-split .theater-scene[data-active="false"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    pointer-events: none;
  }

  /* === LEFT: VISUAL SECTION === */
  .projects-split .scene-visual {
    position: relative;
  }

  .projects-split .screenshot-frame {
    position: relative;
    background: linear-gradient(
      145deg,
      rgba(42, 37, 32, 0.95),
      rgba(35, 30, 26, 0.98)
    );
    border-radius: 8px;
    overflow: hidden;
    box-shadow:
      0 40px 100px -30px rgba(42, 37, 32, 0.5),
      0 0 0 1px rgba(255, 107, 0, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.03);
    transition: transform 0.4s ease, box-shadow 0.4s ease;
  }

  .projects-split .screenshot-frame:hover {
    transform: translateY(-4px) scale(1.01);
    box-shadow:
      0 50px 120px -30px rgba(42, 37, 32, 0.6),
      0 0 0 1px var(--frame-accent, rgba(255, 107, 0, 0.25)),
      0 0 40px -10px var(--frame-accent, rgba(255, 107, 0, 0.1)),
      inset 0 1px 0 rgba(255, 255, 255, 0.05);
  }

  /* Terminal-style header */
  .projects-split .terminal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: rgba(30, 26, 22, 0.6);
    border-bottom: 1px solid rgba(255, 107, 0, 0.1);
  }

  .projects-split .terminal-prompt {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono, monospace);
    font-size: 12px;
  }

  .projects-split .prompt-chevron {
    color: #FF6B00;
    font-weight: bold;
    font-size: 14px;
  }

  .projects-split .prompt-path {
    color: rgba(138, 128, 120, 0.6);
  }

  .projects-split .prompt-cmd {
    font-weight: 600;
  }

  .projects-split .prompt-cursor {
    color: #FF6B00;
    animation: blink 1s step-end infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  .projects-split .terminal-status {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .projects-split .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    animation: statusPulse 2s ease-in-out infinite;
    box-shadow: 0 0 8px currentColor;
  }

  @keyframes statusPulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(1.2); }
  }

  .projects-split .status-text {
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: rgba(138, 128, 120, 0.5);
  }

  /* Screenshot */
  .projects-split .screenshot-container {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
  }

  .projects-split .screenshot-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 0.6s ease;
  }

  .projects-split .screenshot-frame:hover .screenshot-img {
    transform: scale(1.02);
  }

  .projects-split .screenshot-placeholder {
    width: 100%;
    height: 100%;
    background: rgba(42, 37, 32, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .projects-split .placeholder-pulse {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 107, 0, 0.2);
    animation: pulse 1.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.2); opacity: 0.8; }
  }

  .projects-split .screenshot-reflection {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.03) 0%,
      transparent 50%,
      transparent 100%
    );
    pointer-events: none;
  }

  /* Floating badges */
  .projects-split .floating-badges {
    position: absolute;
    bottom: -16px;
    right: 24px;
    display: flex;
    gap: 8px;
  }

  .projects-split .floating-badge {
    font-family: var(--font-mono, monospace);
    font-size: 10px;
    font-weight: 600;
    padding: 6px 12px;
    background: rgba(42, 37, 32, 0.95);
    border: 1px solid var(--badge-accent, rgba(255, 107, 0, 0.3));
    border-radius: 4px;
    color: var(--badge-accent, #FF6B00);
    box-shadow: 0 8px 24px -8px rgba(42, 37, 32, 0.5);
    animation: floatBadge 3s ease-in-out infinite;
    animation-delay: var(--delay, 0s);
  }

  @keyframes floatBadge {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }

  /* === RIGHT: INFO SECTION === */
  .projects-split .scene-info {
    background: linear-gradient(
      165deg,
      rgba(40, 37, 34, 0.97) 0%,
      rgba(35, 32, 29, 0.96) 40%,
      rgba(38, 35, 32, 0.95) 70%,
      rgba(32, 29, 26, 0.94) 100%
    );
    border: 2px solid var(--accent, rgba(255, 107, 0, 0.25));
    border-radius: 0;
    backdrop-filter: blur(20px);
    box-shadow:
      5px 5px 0 0 var(--accent-shadow, rgba(255, 107, 0, 0.2)),
      10px 10px 0 0 rgba(40, 35, 30, 0.85),
      15px 15px 0 0 rgba(20, 18, 16, 0.5),
      0 0 45px -10px rgba(255, 107, 0, 0.06),
      inset 0 1px 0 rgba(255, 255, 255, 0.04);
    overflow: visible;
    position: relative;
  }

  /* Inner glow: bright orange — upper right */
  .projects-split .proj-card-glow-1 {
    position: absolute;
    top: -25px;
    right: -25px;
    width: 220px;
    height: 200px;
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
  .projects-split .proj-card-glow-2 {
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
  .projects-split .proj-card-glow-center {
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
  .projects-split .scene-info::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    width: 28px;
    height: 28px;
    border-top: 3px solid var(--accent, #FF6B00);
    border-left: 3px solid var(--accent, #FF6B00);
    border-radius: 0;
    pointer-events: none;
    z-index: 2;
  }

  /* Corner bracket — bottom-right */
  .projects-split .scene-info::after {
    content: '';
    position: absolute;
    bottom: -2px;
    right: -2px;
    width: 28px;
    height: 28px;
    border-bottom: 3px solid var(--accent, #FF6B00);
    border-right: 3px solid var(--accent, #FF6B00);
    border-radius: 0;
    pointer-events: none;
    z-index: 2;
  }

  /* ── GLYPH: Top dot row ── */
  .projects-split .glyph-dots-top {
    position: absolute;
    top: -8px;
    left: 36px;
    right: 36px;
    height: 3px;
    pointer-events: none;
    z-index: 3;
    background-image: radial-gradient(
      circle at center,
      var(--accent, #FF6B00) 1px,
      transparent 1px
    );
    background-size: 8px 3px;
    opacity: 0.5;
  }

  /* ── GLYPH: Right chevron stripe ── */
  .projects-split .glyph-chevrons-right {
    position: absolute;
    top: 40px;
    right: -12px;
    width: 8px;
    height: 80px;
    pointer-events: none;
    z-index: 3;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .projects-split .glyph-chevrons-right span {
    display: block;
    width: 100%;
    height: 2px;
    background: var(--accent, #FF6B00);
    transform: skewY(-25deg);
  }

  .projects-split .glyph-chevrons-right span:nth-child(odd) { opacity: 0.7; }
  .projects-split .glyph-chevrons-right span:nth-child(even) { opacity: 0.35; }

  /* ── GLYPH: Bottom dashed line ── */
  .projects-split .glyph-dash-bottom {
    position: absolute;
    bottom: -6px;
    left: 28px;
    width: 60%;
    height: 1px;
    pointer-events: none;
    z-index: 3;
    background: repeating-linear-gradient(
      90deg,
      var(--accent, #FF6B00) 0px,
      var(--accent, #FF6B00) 8px,
      transparent 8px,
      transparent 14px
    );
    opacity: 0.4;
  }

  /* ── GLYPH: Bottom-left X mark ── */
  .projects-split .glyph-x-mark {
    position: absolute;
    bottom: -14px;
    left: -14px;
    width: 16px;
    height: 16px;
    pointer-events: none;
    z-index: 3;
    border: 1px solid var(--accent, #FF6B00);
    opacity: 0.35;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .projects-split .glyph-x-mark::before {
    content: '×';
    font-family: var(--font-mono, monospace);
    font-size: 10px;
    color: var(--accent, #FF6B00);
    line-height: 1;
  }

  /* ── GLYPH: Left diamond chain ── */
  .projects-split .glyph-diamonds-left {
    position: absolute;
    bottom: 50px;
    left: -10px;
    pointer-events: none;
    z-index: 3;
    font-family: var(--font-mono, monospace);
    font-size: 7px;
    letter-spacing: 2px;
    writing-mode: vertical-rl;
    color: var(--accent, #FF6B00);
    opacity: 0.3;
  }

  /* ── GLYPH: Top-right status bar ── */
  .projects-split .glyph-status-bar {
    position: absolute;
    top: -6px;
    right: 40px;
    width: 40px;
    height: 4px;
    pointer-events: none;
    z-index: 3;
    background: var(--accent, #FF6B00);
    opacity: 0.6;
    border-radius: 0 0 2px 2px;
  }

  /* Section label inside info card */
  .projects-split .info-section-label {
    display: block;
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    letter-spacing: 0.15em;
    color: var(--accent, #FF6B00);
    margin-bottom: 10px;
    opacity: 0.6;
  }

  /* Hide glyphs on mobile */
  @media (max-width: 900px) {
    .projects-split .glyph-dots-top,
    .projects-split .glyph-chevrons-right,
    .projects-split .glyph-dash-bottom,
    .projects-split .glyph-x-mark,
    .projects-split .glyph-diamonds-left,
    .projects-split .glyph-status-bar {
      display: none;
    }
  }

  .projects-split .info-inner {
    padding: 28px;
    max-height: 520px;
    overflow-y: auto;
  }

  .projects-split .info-inner::-webkit-scrollbar {
    width: 4px;
  }

  .projects-split .info-inner::-webkit-scrollbar-thumb {
    background: var(--accent, rgba(255, 107, 0, 0.15));
    border-radius: 2px;
  }

  .projects-split .info-type {
    display: inline-block;
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 5px 10px;
    border-radius: 5px;
    border: 1px solid;
    margin-bottom: 16px;
  }

  .projects-split .info-title {
    font-family: var(--font-mono, monospace);
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    font-weight: 700;
    color: #E8E0D8;
    margin: 0 0 8px 0;
    letter-spacing: -0.02em;
  }

  .projects-split .info-subtitle {
    font-size: 13px;
    font-weight: 500;
    color: rgba(232, 224, 216, 0.9); /* Brighter, higher contrast */
    margin: 0;
    line-height: 1.4;
  }

  .projects-split .info-divider {
    height: 1px;
    margin: 20px 0;
    opacity: 0.5;
  }

  .projects-split .info-summary {
    font-size: 13.5px; /* Slightly larger */
    line-height: 1.6;
    color: rgba(232, 224, 216, 0.95); /* High contrast cream-white */
    margin: 0 0 20px 0;
  }

  .projects-split .info-architecture {
    margin-bottom: 20px;
  }

  .projects-split .architecture-label {
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent, #FF6B00);
    opacity: 0.7;
    display: block;
    margin-bottom: 10px;
  }

  .projects-split .architecture-preview {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .projects-split .architecture-preview li {
    position: relative;
    padding-left: 14px;
    font-size: 11.5px;
    line-height: 1.5;
    color: rgba(232, 224, 216, 0.85); /* Much brighter */
    margin-bottom: 4px;
  }

  .projects-split .architecture-preview li::before {
    content: '›';
    position: absolute;
    left: 0;
    color: var(--accent, #FF6B00);
    opacity: 0.5;
  }

  .projects-split .info-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 24px;
  }

  .projects-split .stack-tag {
    font-family: var(--font-mono, monospace);
    font-size: 9.5px;
    font-weight: 600; /* Bolder */
    padding: 4px 8px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.08); /* Slightly more visible background */
    color: rgba(232, 224, 216, 0.9); /* Brighter text text */
    border: 1px solid rgba(255, 255, 255, 0.12);
  }

  .projects-split .info-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  .projects-split .info-link {
    font-family: var(--font-mono, monospace);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 10px 14px;
    border-radius: 6px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.25s ease;
  }

  .projects-split .info-link--primary {
    background: rgba(255, 107, 0, 0.1);
    color: #FF6B00;
    border: 1px solid rgba(255, 107, 0, 0.2);
  }

  .projects-split .info-link--primary:hover {
    background: rgba(255, 107, 0, 0.18);
    border-color: #FF6B00;
    transform: translateY(-2px);
  }

  .projects-split .info-link--secondary {
    background: transparent;
    color: rgba(200, 190, 180, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .projects-split .info-link--secondary:hover {
    color: #E8E0D8;
    border-color: rgba(255, 255, 255, 0.15);
  }

  .projects-split .info-link--muted {
    background: transparent;
    color: rgba(200, 190, 180, 0.35);
    border: 1px solid rgba(255, 255, 255, 0.04);
    cursor: default;
  }

  /* === SIDE ARROWS === */
  .projects-split .side-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 20;
    background: rgba(38, 35, 32, 0.6);
    border: 1px solid rgba(255, 107, 0, 0.15);
    border-radius: 8px;
    cursor: pointer;
    padding: 10px 8px;
    transition: all 0.3s ease;
    backdrop-filter: blur(8px);
  }

  .projects-split .side-arrow--left {
    left: -8px;
  }

  .projects-split .side-arrow--right {
    right: -8px;
  }

  .projects-split .side-arrow svg {
    width: 32px;
    height: 32px;
    stroke: rgba(255, 107, 0, 0.7);
    stroke-width: 2.5;
    fill: none;
    transition: all 0.3s ease;
  }

  .projects-split .side-arrow:hover:not(:disabled) {
    background: rgba(255, 107, 0, 0.1);
    border-color: rgba(255, 107, 0, 0.35);
  }

  .projects-split .side-arrow:hover:not(:disabled) svg {
    stroke: #FF6B00;
    transform: scale(1.15);
    filter: drop-shadow(0 0 10px rgba(255, 107, 0, 0.5));
  }

  .projects-split .side-arrow:disabled {
    opacity: 0.2;
    cursor: not-allowed;
    background: rgba(38, 35, 32, 0.3);
    border-color: transparent;
  }

  .projects-split .side-arrow:disabled svg {
    stroke: rgba(138, 128, 120, 0.3);
  }

  /* First-visit hint animation — runs 3 times then stops */
  .projects-split .side-arrow.hint-pulse {
    animation: hintBg 1.8s ease-in-out 3;
  }

  .projects-split .side-arrow.hint-pulse svg {
    animation: hintStroke 1.8s ease-in-out 3;
  }

  @keyframes hintBg {
    0%, 100% {
      border-color: rgba(255, 107, 0, 0.15);
      box-shadow: none;
    }
    50% {
      border-color: rgba(255, 107, 0, 0.5);
      box-shadow: 0 0 16px rgba(255, 107, 0, 0.25);
    }
  }

  @keyframes hintStroke {
    0%, 100% {
      stroke: rgba(255, 107, 0, 0.7);
      filter: none;
      transform: scale(1);
    }
    50% {
      stroke: #FF6B00;
      filter: drop-shadow(0 0 14px rgba(255, 107, 0, 0.7));
      transform: scale(1.2);
    }
  }

  /* === PROJECT INITIALS NAV === */
  .projects-split .project-nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 32px;
  }

  .projects-split .project-nav-item {
    background: rgba(42, 37, 32, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    padding: 6px 10px;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .projects-split .project-nav-item:hover:not(:disabled) {
    border-color: var(--nav-accent, #FF6B00);
    background: rgba(255, 107, 0, 0.08);
  }

  .projects-split .project-nav-item.active {
    background: var(--nav-accent, #FF6B00);
    border-color: var(--nav-accent, #FF6B00);
  }

  .projects-split .project-nav-item.active .nav-initial {
    color: #FFFFFF;
  }

  .projects-split .nav-initial {
    font-family: var(--font-mono, monospace);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: var(--nav-accent, rgba(138, 128, 120, 0.6));
    transition: color 0.3s ease;
  }

  .projects-split .project-nav-item:hover:not(:disabled) .nav-initial {
    color: var(--nav-accent, #FF6B00);
  }

  /* === COUNTER === */
  .projects-split .scene-counter {
    position: absolute;
    top: 0;
    right: 24px;
    font-family: var(--font-mono, monospace);
    font-size: 12px;
    letter-spacing: 0.08em;
  }

  .projects-split .counter-current {
    font-weight: 600;
  }

  .projects-split .counter-divider {
    color: rgba(138, 128, 120, 0.25);
    margin: 0 4px;
  }

  .projects-split .counter-total {
    color: rgba(138, 128, 120, 0.4);
  }

  /* === TABLET: REDUCED SIDEBAR MARGINS === */
  @media (max-width: 1200px) {
    .projects-split {
      --sidebar-width: 40px;
    }

    .projects-split .theater-scene {
      grid-template-columns: 1fr 320px;
      gap: 20px;
    }
  }

  /* === MOBILE: STACKED LAYOUT === */
  @media (max-width: 900px) {
    .projects-split {
      --sidebar-width: 0px; /* No sidebars on mobile */
      padding: 40px 0 60px;
      min-height: auto;
    }

    .projects-split .scene-container {
      max-width: 100%;
      margin-left: 16px;
      margin-right: 16px;
      padding: 0;
    }

    .projects-split .theater-scene {
      grid-template-columns: 1fr;
      gap: 0;
    }

    .projects-split .theater-stage {
      min-height: auto;
    }

    .projects-split .scene-visual {
      order: 1;
    }

    .projects-split .scene-info {
      order: 2;
    }

    .projects-split .floating-badges {
      bottom: -12px;
      right: 16px;
    }

    .projects-split .floating-badge {
      font-size: 9px;
      padding: 5px 10px;
    }

    .projects-split .ghost-title {
      font-size: clamp(30px, 10vw, 60px);
    }

    .projects-split .info-inner {
      max-height: none;
    }

    /* Side arrows on mobile - position closer and smaller */
    .projects-split .side-arrow {
      padding: 8px 4px;
    }

    .projects-split .side-arrow--left {
      left: -4px;
    }

    .projects-split .side-arrow--right {
      right: -4px;
    }

    .projects-split .side-arrow svg {
      width: 22px;
      height: 22px;
    }

    .projects-split .project-nav {
      gap: 6px;
      margin-top: 24px;
    }

    .projects-split .project-nav-item {
      padding: 5px 8px;
    }

    .projects-split .nav-initial {
      font-size: 9px;
    }

    /* ═══════════════════════════════════════
       MOBILE COMPACT CARD LAYOUT
       ═══════════════════════════════════════ */

    /* Hide desktop-only elements when JS renders mobile layout */
    .projects-split .scene-visual,
    .projects-split .scene-info {
      display: none;
    }

    /* ── Card container ── */
    .projects-split .mob-card {
      position: relative;
      background: linear-gradient(
        165deg,
        rgba(40, 37, 34, 0.97) 0%,
        rgba(35, 32, 29, 0.96) 40%,
        rgba(38, 35, 32, 0.95) 70%,
        rgba(32, 29, 26, 0.94) 100%
      );
      border-radius: 0;
      border: 2px solid var(--accent, rgba(255, 107, 0, 0.3));
      box-shadow:
        4px 4px 0 0 var(--accent-shadow, rgba(255, 107, 0, 0.25)),
        8px 8px 0 0 rgba(40, 35, 30, 0.9),
        12px 12px 0 0 rgba(20, 18, 16, 0.6);
      overflow: hidden;
    }

    /* Corner accent — top-left */
    .projects-split .mob-card::before {
      content: '';
      position: absolute;
      top: -2px;
      left: -2px;
      width: 24px;
      height: 24px;
      border-top: 3px solid var(--accent, #FF6B00);
      border-left: 3px solid var(--accent, #FF6B00);
      border-radius: 10px 0 0 0;
      pointer-events: none;
      z-index: 5;
    }

    /* Corner accent — bottom-right */
    .projects-split .mob-card::after {
      content: '';
      position: absolute;
      bottom: -1px;
      right: -1px;
      width: 24px;
      height: 24px;
      border-bottom: 2px solid var(--accent, #FF6B00);
      border-right: 2px solid var(--accent, #FF6B00);
      border-radius: 0 0 10px 0;
      pointer-events: none;
      z-index: 5;
    }

    /* ── Ambient glow layers ── */
    .projects-split .mob-glow-1 {
      position: absolute;
      top: -20px;
      right: -20px;
      width: 180px;
      height: 160px;
      background: radial-gradient(
        ellipse at 70% 30%,
        rgba(255, 107, 0, 0.14) 0%,
        rgba(255, 140, 50, 0.05) 35%,
        transparent 65%
      );
      filter: blur(40px);
      pointer-events: none;
      z-index: 0;
    }

    .projects-split .mob-glow-2 {
      position: absolute;
      bottom: -15px;
      left: -15px;
      width: 160px;
      height: 140px;
      background: radial-gradient(
        ellipse at 30% 70%,
        rgba(255, 140, 50, 0.1) 0%,
        rgba(200, 120, 60, 0.04) 35%,
        transparent 65%
      );
      filter: blur(35px);
      pointer-events: none;
      z-index: 0;
    }

    .projects-split .mob-glow-center {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 80%;
      height: 50%;
      background: radial-gradient(
        ellipse at center,
        rgba(255, 140, 50, 0.06) 0%,
        transparent 50%
      );
      filter: blur(45px);
      pointer-events: none;
      z-index: 0;
    }

    /* ── Top row: 40% screenshot + 60% title ── */
    .projects-split .mob-top-row {
      display: flex;
      gap: 14px;
      padding: 14px 14px 0;
      position: relative;
      z-index: 1;
    }

    /* ── Screenshot area ── */
    .projects-split .mob-screenshot {
      width: 40%;
      flex-shrink: 0;
      border-radius: 6px;
      overflow: hidden;
      background: rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.06);
    }

    .projects-split .mob-terminal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 10px;
      background: rgba(0, 0, 0, 0.4);
      border-bottom: 1px solid rgba(255, 255, 255, 0.04);
    }

    .projects-split .mob-terminal-header .terminal-prompt {
      font-size: 10px;
    }

    .projects-split .mob-terminal-header .status-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .projects-split .mob-screenshot-img-wrap {
      aspect-ratio: 16 / 10;
      overflow: hidden;
    }

    .projects-split .mob-screenshot-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* ── Title section ── */
    .projects-split .mob-title-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 6px;
      padding: 4px 0;
      position: relative;
      z-index: 1;
    }

    .projects-split .mob-section-label {
      font-family: var(--font-mono, monospace);
      font-size: 9px;
      color: var(--accent, #FF6B00);
      text-transform: uppercase;
      letter-spacing: 1.5px;
      opacity: 0.7;
    }

    .projects-split .mob-type-badge {
      display: inline-block;
      align-self: flex-start;
      font-family: var(--font-mono, monospace);
      font-size: 9px;
      padding: 3px 8px;
      border: 1px solid;
      border-radius: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .projects-split .mob-title {
      font-size: 16px;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.95);
      line-height: 1.25;
      margin: 0;
    }

    .projects-split .mob-subtitle {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.45);
      line-height: 1.4;
      margin: 0;
    }

    /* ── Divider ── */
    .projects-split .mob-divider {
      height: 1px;
      margin: 12px 14px;
      border-radius: 1px;
      position: relative;
      z-index: 1;
    }

    /* ── Content section ── */
    .projects-split .mob-content {
      padding: 0 14px 14px;
      position: relative;
      z-index: 1;
    }

    .projects-split .mob-summary {
      font-size: 12px;
      line-height: 1.55;
      color: rgba(255, 255, 255, 0.6);
      margin: 0 0 12px;
    }

    /* Stack tags */
    .projects-split .mob-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-bottom: 12px;
    }

    .projects-split .mob-stack-tag {
      font-family: var(--font-mono, monospace);
      font-size: 9px;
      padding: 3px 8px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 4px;
      color: rgba(255, 255, 255, 0.5);
    }

    /* Links */
    .projects-split .mob-links {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .projects-split .mob-link {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--font-mono, monospace);
      font-size: 11px;
      padding: 8px 14px;
      border-radius: 6px;
      text-decoration: none;
      transition: all 0.25s ease;
      min-height: 36px;
    }

    .projects-split .mob-link--primary {
      background: var(--accent, #FF6B00);
      color: #fff;
    }

    .projects-split .mob-link--primary:active {
      transform: scale(0.96);
      opacity: 0.9;
    }

    .projects-split .mob-link--secondary {
      background: rgba(255, 255, 255, 0.06);
      color: rgba(255, 255, 255, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .projects-split .mob-link--muted {
      color: rgba(255, 255, 255, 0.3);
      font-style: italic;
      padding: 8px 0;
    }

    /* Side arrows adjustments for mobile card */
    .projects-split .side-arrow {
      top: 30%;
    }
  }

  @media (max-width: 480px) {
    .projects-split .screenshot-frame {
      border-radius: 8px;
    }

    .projects-split .terminal-header {
      padding: 10px 12px;
    }

    .projects-split .terminal-prompt {
      font-size: 10px;
    }

    .projects-split .prompt-path {
      display: none; /* Hide path on very small screens */
    }

    .projects-split .info-inner {
      padding: 20px;
    }

    .projects-split .info-links {
      flex-direction: column;
    }

    .projects-split .info-link {
      justify-content: center;
    }
  }

  /* === REDUCED MOTION === */
  @media (prefers-reduced-motion: reduce) {
    .projects-split .theater-scene,
    .projects-split .ghost-title,
    .projects-split .screenshot-frame,
    .projects-split .floating-badge {
      transition: opacity 0.2s ease !important;
      animation: none !important;
    }
  }
`;

export default Projects;