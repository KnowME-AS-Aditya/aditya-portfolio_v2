import React, { useEffect, useRef, useState } from 'react';
import gsap from '../../utils/gsap';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  // === WALLPAPER ANIMATION ===
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const bgTitle = section.querySelector<HTMLElement>('.contact-wp-bg');
    const title = section.querySelector<HTMLElement>('.contact-wp-title');
    const starEl = section.querySelector<HTMLElement>('.contact-star-bloom');
    const card = section.querySelector<HTMLElement>('.contact-card');
    const formInputs = section.querySelectorAll<HTMLElement>('.contact-form input, .contact-form textarea, .contact-form button');

    gsap.set(bgTitle, { opacity: 0.06, scale: 1, filter: 'blur(2px)' });
    gsap.set(title, { opacity: 0.08, scale: 1, filter: 'blur(1.5px)' });
    gsap.set(starEl, { opacity: 0, scale: 1 });
    gsap.set(card, { opacity: 0, y: 40 });
    gsap.set(formInputs, { opacity: 0, y: 16 });

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(card, { opacity: 1, y: 0 });
      gsap.set(formInputs, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth <= 820;
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: isMobile ? 'top 85%' : (window.innerHeight > 900 ? 'top 40%' : 'top 35%'),
          once: true,
        },
      });

      tl.to(bgTitle, { opacity: 0.4, scale: 1.04, filter: 'blur(0px)', duration: 0.9, ease: 'power2.out' }, 0);
      tl.to(title, { opacity: 0.75, scale: 1.02, filter: 'blur(0px)', duration: 0.8, ease: 'power2.out' }, 0.1);
      tl.to(starEl, { opacity: 0.45, scale: 1.08, duration: 0.15, ease: 'power2.out' }, 0.35);
      tl.to(starEl, { opacity: 0, scale: 1.15, duration: 0.6, ease: 'power1.out' }, 0.5);
      tl.to(bgTitle, { opacity: 0.06, scale: 1, filter: 'blur(2px)', duration: 0.8, ease: 'power2.inOut' }, 0.55);
      tl.to(title, { opacity: 0.08, scale: 1, filter: 'blur(1.5px)', duration: 0.8, ease: 'power2.inOut' }, 0.55);
      tl.to(card, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 0.6);
      tl.to(formInputs, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' }, 0.75);
    }, section);

    return () => ctx.revert();
  }, []);

  // === FORM SUBMISSION ===
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim()) {
      setSubmitStatus('error');
      setStatusMessage('Please write a message before submitting.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: name.trim() || 'Anonymous',
          email: email.trim() || 'Not provided',
          message: message.trim(),
          subject: `Portfolio Contact \u2014 ${name.trim() || 'New Message'}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setStatusMessage('Message sent successfully! I\'ll get back to you soon.');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
    } catch (error) {
      setSubmitStatus('error');
      setStatusMessage('Failed to send message. Please try the email button instead.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="no-parallax"
      aria-labelledby="contact-heading"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: window.innerWidth <= 820 ? 'auto' : '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        overflow: 'visible',
        paddingTop: 'clamp(60px, 8vh, 100px)',
        paddingBottom: 'clamp(80px, 10vh, 120px)',
      }}
    >
      <style>{contactStyles}</style>

      {/* Wallpaper layer */}
      <div className="contact-wp-layer" aria-hidden="true">
        <div className="contact-wp-bg">CONTACT</div>
        <div className="contact-wp-title">CONTACT</div>
        <div className="contact-star-bloom" />
      </div>

      {/* === MAIN CARD (HYBRID PANEL) === */}
      <div className="contact-card">

        {/* ── Outer glyphs ── */}
        <div className="cg-dots-top" aria-hidden="true" />
        <div className="cg-dots-bottom" aria-hidden="true" />
        <div className="cg-bar-tl" aria-hidden="true" />
        <div className="cg-bar-tr" aria-hidden="true" />
        <div className="cg-chevrons-l" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
        <div className="cg-chevrons-r" aria-hidden="true">
          <span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
        </div>
        <div className="cg-dash-bot" aria-hidden="true" />
        <div className="cg-x-bl" aria-hidden="true" />
        <div className="cg-x-tr" aria-hidden="true" />
        <div className="cg-diamonds-l" aria-hidden="true">{'\u25C7\u25C7\u25C7\u25C7\u25C7'}</div>
        <div className="cg-diamonds-r" aria-hidden="true">{'\u25C7\u25C7\u25C7\u25C7\u25C7'}</div>

        {/* ━━ TOP: LIGHT CREAM HEADER PANEL ━━ */}
        <div className="contact-header-panel">
          <span className="contact-section-label">// TRANSMISSION.INIT</span>
          <h2 id="contact-heading" className="contact-heading">Let's Connect</h2>
          <p className="contact-description">
            I'm currently open to new opportunities and collaborations. 
            Whether you have a question or just want to say hi, feel free to reach out.
          </p>

          {/* Quick contact options */}
          <div className="contact-options">
            <a 
              href="mailto:adityaen.official101@gmail.com"
              className="contact-option"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-option-icon">{'\u2709'}</span>
              <span>Email</span>
            </a>
            <a 
              href="https://www.linkedin.com/in/aditya-ranjan-sahoo-277722259/"
              className="contact-option"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-option-icon">in</span>
              <span>LinkedIn</span>
            </a>
            <a 
              href="https://github.com/KnowME-AS-Aditya"
              className="contact-option"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-option-icon">gh</span>
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* ━━ DIVIDER BAR ━━ */}
        <div className="contact-divider-bar" aria-hidden="true">
          <span className="divider-label">SYS.INPUT</span>
          <span className="divider-line" />
          <span className="divider-dot" />
        </div>

        {/* ━━ BOTTOM: DARK FORM PANEL ━━ */}
        <div className="contact-form-panel">
          <span className="form-panel-label">// MSG.COMPOSE</span>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label className="contact-form-label" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
              <div className="form-field">
                <label className="contact-form-label" htmlFor="contact-email">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-field">
              <label className="contact-form-label" htmlFor="contact-message">
                Message *
              </label>
              <textarea
                id="contact-message"
                placeholder="Your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div className="form-footer">
              <button 
                type="submit" 
                className="contact-form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
              <span className="form-footer-note">* Or use the email button above</span>
            </div>

            {submitStatus !== 'idle' && (
              <p className={`contact-status ${submitStatus}`}>
                {statusMessage}
              </p>
            )}
          </form>
        </div>

        {/* ━━ BOTTOM STATUS READOUT ━━ */}
        <div className="contact-readout" aria-hidden="true">
          <span className="readout-text">CHANNEL // OPEN</span>
          <span className="readout-dots"><span /><span /><span /></span>
          <span className="readout-line" />
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// CONTACT STYLES
// ============================================================================
const contactStyles = `
  /* === WALLPAPER LAYER === */
  #contact .contact-wp-layer {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    overflow: hidden;
    height: 100%;
    max-height: 600px;
  }

  @media (min-width: 821px) {
    #contact .contact-wp-layer {
      max-height: none;
    }
  }

  #contact .contact-wp-bg {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono, monospace);
    font-size: clamp(70px, 12vw, 280px);
    font-weight: 800;
    color: rgba(255, 107, 0, 0.35);
    letter-spacing: -4px;
  }

  #contact .contact-wp-title {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--font-mono, monospace);
    font-size: clamp(55px, 10vw, 220px);
    font-weight: 700;
    color: #FF6B00;
    letter-spacing: -2px;
  }

  #contact .contact-star-bloom {
    position: absolute;
    width: clamp(400px, 80vw, 800px);
    height: clamp(300px, 60vh, 600px);
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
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
    max-width: 100%;
  }

  /* ════════════════════════════════════════════════
     MAIN CARD — Hybrid Light/Dark Panel
     ════════════════════════════════════════════════ */
  #contact .contact-card {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 720px;
    margin: 0 auto;
    border-radius: 8px;
    overflow: visible;
    box-shadow:
      0 30px 80px -20px rgba(0, 0, 0, 0.5),
      0 0 0 1px rgba(255, 107, 0, 0.08);
  }

  /* ── Corner brackets ── */
  #contact .contact-card::before {
    content: '';
    position: absolute;
    top: -1px; left: -1px;
    width: 32px; height: 32px;
    border-top: 2px solid #FF6B00;
    border-left: 2px solid #FF6B00;
    border-radius: 8px 0 0 0;
    pointer-events: none;
    z-index: 4;
  }

  #contact .contact-card::after {
    content: '';
    position: absolute;
    bottom: -1px; right: -1px;
    width: 32px; height: 32px;
    border-bottom: 2px solid #FF6B00;
    border-right: 2px solid #FF6B00;
    border-radius: 0 0 8px 0;
    pointer-events: none;
    z-index: 4;
  }

  /* ═══════════════════════════════════════
     GLYPH DECORATIONS  
     ═══════════════════════════════════════ */

  /* Top dot row */
  #contact .cg-dots-top {
    position: absolute;
    top: -8px; left: 40px; right: 40px;
    height: 3px;
    pointer-events: none; z-index: 5;
    background-image: radial-gradient(circle at center, #FF6B00 1px, transparent 1px);
    background-size: 8px 3px;
    opacity: 0.5;
  }

  /* Bottom dot row */
  #contact .cg-dots-bottom {
    position: absolute;
    bottom: -8px; left: 60px; right: 60px;
    height: 3px;
    pointer-events: none; z-index: 5;
    background-image: radial-gradient(circle at center, #FF6B00 1px, transparent 1px);
    background-size: 10px 3px;
    opacity: 0.35;
  }

  /* Top-left status bar */
  #contact .cg-bar-tl {
    position: absolute;
    top: -6px; left: 44px;
    width: 32px; height: 4px;
    background: #FF6B00;
    opacity: 0.65;
    border-radius: 0 0 2px 2px;
    pointer-events: none; z-index: 5;
  }

  /* Top-right status bar */
  #contact .cg-bar-tr {
    position: absolute;
    top: -6px; right: 44px;
    width: 24px; height: 4px;
    background: #FF6B00;
    opacity: 0.45;
    border-radius: 0 0 2px 2px;
    pointer-events: none; z-index: 5;
  }

  /* Left chevron stripe */
  #contact .cg-chevrons-l {
    position: absolute;
    top: 80px; left: -14px;
    width: 8px; height: 90px;
    pointer-events: none; z-index: 5;
    display: flex; flex-direction: column; gap: 4px;
  }

  #contact .cg-chevrons-l span {
    display: block; width: 100%; height: 2px;
    background: #FF6B00;
    transform: skewY(-25deg);
  }
  #contact .cg-chevrons-l span:nth-child(odd) { opacity: 0.7; }
  #contact .cg-chevrons-l span:nth-child(even) { opacity: 0.3; }

  /* Right chevron stripe */
  #contact .cg-chevrons-r {
    position: absolute;
    bottom: 100px; right: -14px;
    width: 8px; height: 90px;
    pointer-events: none; z-index: 5;
    display: flex; flex-direction: column; gap: 4px;
  }

  #contact .cg-chevrons-r span {
    display: block; width: 100%; height: 2px;
    background: #FF6B00;
    transform: skewY(25deg);
  }
  #contact .cg-chevrons-r span:nth-child(odd) { opacity: 0.6; }
  #contact .cg-chevrons-r span:nth-child(even) { opacity: 0.25; }

  /* Bottom dashed line */
  #contact .cg-dash-bot {
    position: absolute;
    bottom: -6px; left: 32px;
    width: 55%;
    height: 1px;
    pointer-events: none; z-index: 5;
    background: repeating-linear-gradient(
      90deg,
      #FF6B00 0px, #FF6B00 8px,
      transparent 8px, transparent 14px
    );
    opacity: 0.4;
  }

  /* Bottom-left X mark */
  #contact .cg-x-bl {
    position: absolute;
    bottom: -16px; left: -16px;
    width: 18px; height: 18px;
    pointer-events: none; z-index: 5;
    border: 1px solid #FF6B00;
    opacity: 0.35;
    display: flex; align-items: center; justify-content: center;
  }
  #contact .cg-x-bl::before {
    content: '\\00d7';
    font-family: var(--font-mono, monospace);
    font-size: 11px; color: #FF6B00; line-height: 1;
  }

  /* Top-right X mark */
  #contact .cg-x-tr {
    position: absolute;
    top: -16px; right: -16px;
    width: 18px; height: 18px;
    pointer-events: none; z-index: 5;
    border: 1px solid #FF6B00;
    opacity: 0.3;
    display: flex; align-items: center; justify-content: center;
  }
  #contact .cg-x-tr::before {
    content: '\\00d7';
    font-family: var(--font-mono, monospace);
    font-size: 11px; color: #FF6B00; line-height: 1;
  }

  /* Left diamond chain */
  #contact .cg-diamonds-l {
    position: absolute;
    bottom: 60px; left: -12px;
    pointer-events: none; z-index: 5;
    font-family: var(--font-mono, monospace);
    font-size: 7px; letter-spacing: 2px;
    writing-mode: vertical-rl;
    color: #FF6B00; opacity: 0.3;
  }

  /* Right diamond chain */
  #contact .cg-diamonds-r {
    position: absolute;
    top: 60px; right: -12px;
    pointer-events: none; z-index: 5;
    font-family: var(--font-mono, monospace);
    font-size: 7px; letter-spacing: 2px;
    writing-mode: vertical-rl;
    color: #FF6B00; opacity: 0.25;
  }

  /* ═══════════════════════════════════════
     LIGHT HEADER PANEL (cream)
     ═══════════════════════════════════════ */
  #contact .contact-header-panel {
    background: linear-gradient(
      165deg,
      rgba(245, 240, 235, 0.98) 0%,
      rgba(255, 253, 249, 0.95) 100%
    );
    padding: clamp(32px, 5vw, 48px);
    border-radius: 8px 8px 0 0;
    text-align: center;
    position: relative;
  }

  /* Tech grid on cream panel */
  #contact .contact-header-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.03;
    background-image:
      linear-gradient(rgba(42, 37, 32, 0.5) 1px, transparent 1px),
      linear-gradient(90deg, rgba(42, 37, 32, 0.5) 1px, transparent 1px);
    background-size: 40px 40px;
    border-radius: 8px 8px 0 0;
  }

  #contact .contact-section-label {
    display: block;
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    letter-spacing: 0.15em;
    color: #FF6B00;
    margin-bottom: 12px;
    opacity: 0.6;
  }

  #contact .contact-heading {
    font-family: var(--font-mono, 'Source Code Pro', monospace);
    font-size: clamp(1.8rem, 3.5vw, 2.4rem);
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    margin: 0 0 16px 0;
    background: linear-gradient(180deg, #333 0%, #555 40%, #777 70%, #999 100%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.15));
  }

  #contact .contact-description {
    font-size: 15px;
    line-height: 1.6;
    color: var(--text-color, #333333); /* Strong contrast for primary description */
    font-weight: 500;
    margin: 0 0 28px 0;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
    position: relative;
  }

  /* === CONTACT OPTIONS === */
  #contact .contact-options {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    position: relative;
  }

  #contact .contact-option {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    background: rgba(42, 37, 32, 0.06);
    border: 1px solid rgba(42, 37, 32, 0.1);
    border-radius: 6px;
    font-family: var(--font-mono, monospace);
    font-size: 12px;
    color: #4A4440;
    text-decoration: none;
    transition: all 0.3s ease;
  }

  #contact .contact-option:hover {
    background: rgba(255, 107, 0, 0.08);
    border-color: #FF6B00;
    color: #FF6B00;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(255, 107, 0, 0.15);
  }

  #contact .contact-option-icon {
    font-size: 13px;
    font-weight: 700;
    opacity: 0.6;
  }

  /* ═══════════════════════════════════════
     DIVIDER BAR
     ═══════════════════════════════════════ */
  #contact .contact-divider-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px clamp(32px, 5vw, 48px);
    background: linear-gradient(90deg, #FF6B00, #CC5500);
    position: relative;
  }

  #contact .divider-label {
    font-family: var(--font-mono, monospace);
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 0.2em;
    color: rgba(255, 255, 255, 0.85);
    white-space: nowrap;
  }

  #contact .divider-line {
    flex: 1;
    height: 1px;
    background: repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.4) 0px,
      rgba(255, 255, 255, 0.4) 6px,
      transparent 6px,
      transparent 12px
    );
  }

  #contact .divider-dot {
    width: 5px;
    height: 5px;
    background: rgba(255, 255, 255, 0.7);
    border-radius: 50%;
    animation: statusPulseContact 2s ease-in-out infinite;
  }

  @keyframes statusPulseContact {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  /* ═══════════════════════════════════════
     DARK FORM PANEL
     ═══════════════════════════════════════ */
  #contact .contact-form-panel {
    background: linear-gradient(
      165deg,
      rgba(38, 35, 32, 0.98) 0%,
      rgba(30, 27, 24, 0.96) 100%
    );
    padding: clamp(28px, 5vw, 40px) clamp(32px, 5vw, 48px);
    border-radius: 0 0 8px 8px;
    position: relative;
  }

  /* Tech grid overlay on dark panel */
  #contact .contact-form-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.02;
    background-image:
      linear-gradient(rgba(255, 107, 0, 0.5) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 107, 0, 0.5) 1px, transparent 1px);
    background-size: 40px 40px;
    border-radius: 0 0 8px 8px;
  }

  #contact .form-panel-label {
    display: block;
    font-family: var(--font-mono, monospace);
    font-size: 9px;
    letter-spacing: 0.15em;
    color: #FF6B00;
    margin-bottom: 20px;
    opacity: 0.5;
  }

  /* === FORM === */
  #contact .contact-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    position: relative;
  }

  #contact .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  #contact .form-field {
    display: flex;
    flex-direction: column;
  }

  #contact .contact-form-label {
    font-family: var(--font-mono, monospace);
    font-size: 10px; /* Slightly larger */
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(232, 224, 216, 0.85); /* Much brighter against the dark form background */
    text-align: left;
    margin-bottom: 6px;
  }

  #contact .contact-form input,
  #contact .contact-form textarea {
    width: 100%;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    padding: 13px 16px;
    color: #E8E0D8;
    font-family: var(--font-family, 'Inter', system-ui);
    font-size: 14px;
    line-height: 1.5;
    transition: all 0.25s ease;
  }

  #contact .contact-form input:focus,
  #contact .contact-form textarea:focus {
    outline: none;
    border-color: rgba(255, 107, 0, 0.5);
    background: rgba(255, 107, 0, 0.03);
    box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.1);
  }

  #contact .contact-form input::placeholder,
  #contact .contact-form textarea::placeholder {
    color: rgba(200, 190, 180, 0.45); /* slightly more visible placeholders */
  }

  #contact .contact-form textarea {
    resize: vertical;
    min-height: 110px;
  }

  #contact .form-footer {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 4px;
  }

  #contact .form-footer-note {
    font-family: var(--font-mono, monospace);
    font-size: 10px;
    color: rgba(200, 190, 180, 0.35);
  }

  #contact .contact-form-submit {
    font-family: var(--font-mono, 'Source Code Pro', monospace);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #FF6B00;
    background: transparent;
    border: 1px solid #FF6B00;
    border-radius: 4px;
    padding: 14px 28px;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);
    white-space: nowrap;
  }

  #contact .contact-form-submit:hover,
  #contact .contact-form-submit:focus {
    background: rgba(255, 107, 0, 0.1);
    outline: none;
    transform: translate3d(-3px, -3px, 0);
    box-shadow: 3px 3px 0 0 #FF6B00;
  }

  #contact .contact-form-submit:active {
    transform: translate3d(-1px, -1px, 0);
    box-shadow: 1px 1px 0 0 #FF6B00;
  }

  #contact .contact-form-submit:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  #contact .contact-form-submit:disabled:hover {
    background: transparent;
    transform: none;
    box-shadow: none;
  }

  /* === STATUS MESSAGES === */
  #contact .contact-status {
    font-family: var(--font-mono, monospace);
    font-size: 12px;
    padding: 12px 16px;
    border-radius: 6px;
    text-align: center;
  }

  #contact .contact-status.success {
    background: rgba(255, 107, 0, 0.1);
    border: 1px solid rgba(255, 107, 0, 0.3);
    color: #FF6B00;
  }

  #contact .contact-status.error {
    background: rgba(255, 77, 91, 0.1);
    border: 1px solid rgba(255, 77, 91, 0.3);
    color: #ff4d5b;
  }

  /* ═══════════════════════════════════════
     BOTTOM STATUS READOUT
     ═══════════════════════════════════════ */
  #contact .contact-readout {
    position: absolute;
    bottom: 8px;
    right: clamp(32px, 5vw, 48px);
    display: flex;
    align-items: center;
    gap: 8px;
    pointer-events: none;
  }

  #contact .readout-text {
    font-family: var(--font-mono, monospace);
    font-size: 8px;
    letter-spacing: 0.15em;
    color: rgba(200, 190, 180, 0.3);
  }

  #contact .readout-dots {
    display: flex;
    gap: 3px;
  }

  #contact .readout-dots span {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: #FF6B00;
  }

  #contact .readout-dots span:nth-child(1) { opacity: 0.7; }
  #contact .readout-dots span:nth-child(2) { opacity: 0.45; }
  #contact .readout-dots span:nth-child(3) { opacity: 0.2; }

  #contact .readout-line {
    width: 40px;
    height: 1px;
    background: repeating-linear-gradient(
      90deg,
      rgba(255, 107, 0, 0.25) 0px,
      rgba(255, 107, 0, 0.25) 4px,
      transparent 4px,
      transparent 8px
    );
  }

  /* ═══════════════════════════════════════
     MOBILE
     ═══════════════════════════════════════ */
  @media (max-width: 820px) {
    #contact {
      min-height: auto !important;
      padding: 60px 16px 80px !important;
    }

    #contact .contact-card {
      max-width: 100%;
    }

    #contact .contact-options {
      flex-direction: column;
      gap: 10px;
    }

    #contact .contact-option {
      justify-content: center;
    }

    #contact .form-row {
      grid-template-columns: 1fr;
    }

    #contact .form-footer {
      flex-direction: column;
      align-items: stretch;
    }

    #contact .contact-form-submit {
      width: 100%;
    }

    #contact .form-footer-note {
      text-align: center;
    }

    /* Hide glyphs on mobile */
    #contact .cg-dots-top,
    #contact .cg-dots-bottom,
    #contact .cg-bar-tl,
    #contact .cg-bar-tr,
    #contact .cg-chevrons-l,
    #contact .cg-chevrons-r,
    #contact .cg-dash-bot,
    #contact .cg-x-bl,
    #contact .cg-x-tr,
    #contact .cg-diamonds-l,
    #contact .cg-diamonds-r,
    #contact .contact-readout {
      display: none;
    }
  }

  @media (max-width: 480px) {
    #contact .contact-form input,
    #contact .contact-form textarea {
      padding: 11px 14px;
    }

    #contact .contact-header-panel {
      padding: 28px 20px;
    }

    #contact .contact-form-panel {
      padding: 24px 20px;
    }
  }
`;

export default Contact;