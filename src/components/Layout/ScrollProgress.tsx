import React, { useEffect, useRef, useState } from 'react';
import gsap from '../../utils/gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// if (typeof window !== 'undefined') {
//   try { gsap.registerPlugin(ScrollTrigger); } catch {}
// }

interface Section {
  id: string;
  label: string;
}

const sections: Section[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const ScrollProgress: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wireRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Wire fill animation tied to scroll
      gsap.to(wireRef.current, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.3,
        },
      });

      // Section detection
      sections.forEach((section, index) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="scroll-progress">
      <style>{`
        .scroll-progress {
          position: fixed;
          left: 32px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0;
          pointer-events: none;
        }

        /* Hide on mobile */
        @media (max-width: 1024px) {
          .scroll-progress {
            display: none;
          }
        }

        /* === WIRE TRACK === */
        .scroll-wire-track {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: rgba(255, 107, 0, 0.1);
          transform: translateX(-50%);
          border-radius: 1px;
        }

        /* === WIRE FILL (ANIMATED) === */
        .scroll-wire-fill {
          position: absolute;
          left: 50%;
          top: 0;
          width: 2px;
          height: 100%;
          background: linear-gradient(
            180deg,
            #FF6B00 0%,
            rgba(255, 107, 0, 0.6) 100%
          );
          transform: translateX(-50%) scaleY(0);
          transform-origin: top center;
          border-radius: 1px;
          box-shadow: 0 0 12px rgba(255, 107, 0, 0.4);
        }

        /* === SECTION NODES === */
        .scroll-nodes {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 28px;
          z-index: 2;
        }

        .scroll-node {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          pointer-events: auto;
          cursor: pointer;
        }

        /* Node dot */
        .scroll-node-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255, 107, 0, 0.15);
          border: 2px solid rgba(255, 107, 0, 0.3);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .scroll-node-dot::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          background: transparent;
          transition: all 0.4s ease;
        }

        /* Active node */
        .scroll-node.active .scroll-node-dot {
          background: #FF6B00;
          border-color: #FF6B00;
          box-shadow: 0 0 16px rgba(255, 107, 0, 0.6);
        }

        .scroll-node.active .scroll-node-dot::after {
          background: rgba(255, 107, 0, 0.15);
        }

        /* Hover effect */
        .scroll-node:hover .scroll-node-dot {
          border-color: #FF6B00;
          transform: scale(1.2);
        }

        /* Node label */
        .scroll-node-label {
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(136, 146, 176, 0.5);
          opacity: 0;
          transform: translateX(-8px);
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .scroll-node:hover .scroll-node-label,
        .scroll-node.active .scroll-node-label {
          opacity: 1;
          transform: translateX(0);
        }

        .scroll-node.active .scroll-node-label {
          color: #FF6B00;
        }

        /* Passed nodes (scrolled past) */
        .scroll-node.passed .scroll-node-dot {
          background: rgba(255, 107, 0, 0.4);
          border-color: rgba(255, 107, 0, 0.5);
        }
      `}</style>

      {/* Wire track (background) */}
      <div className="scroll-wire-track" />
      
      {/* Wire fill (animated) */}
      <div ref={wireRef} className="scroll-wire-fill" />

      {/* Section nodes */}
      <div className="scroll-nodes">
        {sections.map((section, index) => (
          <div
            key={section.id}
            className={`scroll-node ${
              index === activeIndex ? 'active' : ''
            } ${index < activeIndex ? 'passed' : ''}`}
            onClick={() => handleClick(section.id)}
          >
            <div className="scroll-node-dot" />
            <span className="scroll-node-label">{section.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollProgress;