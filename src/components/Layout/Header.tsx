import React, { useEffect, useRef, useState } from "react";
import gsap from "../../utils/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MobileNav  from "./MobileNav";


// if (typeof window !== "undefined") {
//   try {
//     gsap.registerPlugin(ScrollTrigger);
//   } catch {}
// }

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

// === CONTINENT MAPPING ===
const CONTINENT_MAP: Record<string, string> = {
  'AF': 'Africa',
  'AN': 'Antarctica',
  'AS': 'Asia',
  'EU': 'Europe',
  'NA': 'N. America',
  'OC': 'Oceania',
  'SA': 'S. America',
};

const Header: React.FC = () => {
  const headerRef = useRef<HTMLElement | null>(null);
  const matrixRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const wireRef = useRef<HTMLDivElement | null>(null);
  const dataRef = useRef<HTMLDivElement | null>(null);
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(-1);

  //mobile nav state 
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // === SCROLL STATE FOR BLUR EFFECT ===
  const [isScrolled, setIsScrolled] = useState(false);

  // === REAL DATA STATE ===
  const [currentTime, setCurrentTime] = useState<string>('');
  const [timezone, setTimezone] = useState<string>('');
  const [continent, setContinent] = useState<string>('');
  const [dataLoaded, setDataLoaded] = useState<boolean>(false);

  // === TIME UPDATE ===
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      setCurrentTime(`${hours}:${minutes}:${seconds}`);

      // Get timezone abbreviation
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const tzAbbr = now.toLocaleTimeString('en-US', { timeZoneName: 'short' }).split(' ').pop() || '';
      setTimezone(tzAbbr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // === GEOLOCATION (Continent) ===
useEffect(() => {
  let cancelled = false;

  const fetchLocation = async () => {
    try {
      const response = await fetch('https://ipapi.co/json/', {
        headers: { Accept: 'application/json' },
      });

      const data = await response.json();

      if (data.error || !data.continent_code) {
        throw new Error('Invalid geolocation response');
      }

      const continentName =
        CONTINENT_MAP[data.continent_code] ?? data.continent_code;

      if (!cancelled) {
        setContinent(continentName);
        setDataLoaded(true);
      }
    } catch {
      // Silent fallback — UX > telemetry
      if (!cancelled) {
        setContinent('Local'); // or 'Local'
        setDataLoaded(true);
      }
    }
  };

  fetchLocation();

  return () => {
    cancelled = true;
  };
}, []);


  // === GSAP ANIMATIONS ===
  useEffect(() => {
    const header = headerRef.current;
    const matrix = matrixRef.current;
    const nav = navRef.current;
    const dataEl = dataRef.current;
    if (!header || !matrix || !nav) return;

    const navLinks = nav.querySelectorAll('a');
    const resumeBtn = nav.querySelector('.nav-resume');

    // === INITIAL STATES ===
    gsap.set(header, { opacity: 1, y: 0 });
    gsap.set(matrix, { opacity: 0.5, clipPath: 'inset(0 0% 0 0)' });
    gsap.set(navLinks, { opacity: 0, x: 12, pointerEvents: 'none' });
    // gsap.set(resumeBtn, { opacity: 0, x: 12, pointerEvents: 'none' });
    gsap.set(wireRef.current, { opacity: 0 });
    
    // Data element: visible initially, fades with matrix
    if (dataEl) {
      gsap.set(dataEl, { opacity: 1 });
    }

    const ctx = gsap.context(() => {
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
        },
      });

      // Matrix + Data recede together
      masterTl.to(matrix, {
        opacity: 0.12,
        clipPath: 'inset(0 88% 0 0)',
        duration: 0.7,
        ease: 'power2.inOut',
      }, 0);

      if (dataEl) {
        masterTl.to(dataEl, {
          opacity: 0,
          x: -20,
          duration: 0.4,
          ease: 'power2.in',
        }, 0);
      }

      // Nav reveals
      masterTl.to(navLinks, {
        opacity: 1,
        x: 0,
        pointerEvents: 'auto',
        stagger: 0.05,
        duration: 0.2,
        ease: 'power2.out',
      }, 0.35);

      masterTl.to(wireRef.current, {
        opacity: 1,
        duration: 0.2,
      }, 0.4);

      // masterTl.to(resumeBtn, {
      //   opacity: 1,
      //   x: 0,
      //   pointerEvents: 'auto',
      //   duration: 0.2,
      //   ease: 'power2.out',
      // }, 0.5);

      // === BLUR TRIGGER: Activate when scrolling past Hero ===
      ScrollTrigger.create({
        trigger: "#hero",
        start: "bottom top",
        end: "bottom top",
        onEnter: () => setIsScrolled(true),
        onLeaveBack: () => setIsScrolled(false),
      });

      // Section activation
      SECTIONS.forEach((section, index) => {
        const el = document.getElementById(section.id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  // === WIRE FOLLOWS ACTIVE NAV ===
  useEffect(() => {
    if (activeIndex < 0) return;
    const wire = wireRef.current;
    const target = navRefs.current[activeIndex];
    if (!wire || !target) return;

    const rect = target.getBoundingClientRect();
    const parentRect = target.parentElement!.getBoundingClientRect();
    const x = rect.left + rect.width / 2 - parentRect.left;

    gsap.to(wire, {
      width: x,
      duration: 0.4,
      ease: "power2.out",
    });
  }, [activeIndex]);

  return (<>
    <header ref={headerRef} className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 200;
          height: 56px;
          /* NO blur by default - transparent over Hero */
          backdrop-filter: none;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition: backdrop-filter 0.4s ease, background 0.4s ease, border-bottom 0.4s ease;
        }

        /* Blur appears ONLY when scrolled past Hero */
        .site-header.scrolled {
          backdrop-filter: blur(14px);
          background: linear-gradient(
            180deg,
            rgba(229, 221, 213, 0.95) 0%,
            rgba(229, 221, 213, 0.88) 100%
          );
          border-bottom: 1px solid rgba(42, 37, 32, 0.08);
        }

        .header-inner {
  position: relative;
  max-width: 100%; /* Changed from 1200px on mobile */
  height: 100%;
  margin: 0 auto;
  padding: 0 16px; /* Reduced padding on mobile */
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow-x: clip; /* Prevent child overflow */
}

@media (min-width: 1025px) {
  .header-inner {
    max-width: 1200px;
    padding: 0 32px;
  }
}

        /* === BRAND === */
        .brand-block {
          position: relative;
          display: flex;
          align-items: center;
          z-index: 10;
        }

        .brand-mark {
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.1em;
          background: linear-gradient(135deg, #FF6B00, #2A2520);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: none;
        }

        .brand-dots {
          display: grid;
          grid-template-columns: repeat(3, 3px);
          gap: 2px;
          margin-left: 10px;
        }

        .brand-dots span {
          width: 3px;
          height: 3px;
          background: #FF6B00;
          border-radius: 50%;
        }

        .brand-dots span:nth-child(1) { opacity: 1; }
        .brand-dots span:nth-child(2) { opacity: 0.6; }
        .brand-dots span:nth-child(3) { opacity: 0.3; }
        .brand-dots span:nth-child(4) { opacity: 0.7; }
        .brand-dots span:nth-child(5) { opacity: 0.4; }
        .brand-dots span:nth-child(6) { opacity: 0.15; }

        /* === HUD DOT MATRIX === */
        .hud-matrix {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 90px;
          max-width: calc(100% - 90px);
          z-index: 1;
          pointer-events: none;
          overflow: hidden;
        }

        .hud-matrix-inner {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(
            circle at center,
            rgba(255, 107, 0, 0.35) 0%,
            rgba(255, 107, 0, 0.35) 1px,
            transparent 1px
          );
          background-size: 10px 8px;
          mask-image: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.8) 0%,
            rgba(0, 0, 0, 0.4) 25%,
            rgba(0, 0, 0, 0.15) 50%,
            transparent 75%
          );
          -webkit-mask-image: linear-gradient(
            90deg,
            rgba(0, 0, 0, 0.8) 0%,
            rgba(0, 0, 0, 0.4) 25%,
            rgba(0, 0, 0, 0.15) 50%,
            transparent 75%
          );
        }

        /* === REAL DATA DISPLAY === */
        .header-data {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          gap: 24px;
          z-index: 5;
          pointer-events: none;
        }

        .data-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: 10px;
          letter-spacing: 0.08em;
          color: rgba(255, 107, 0, 0.7);
        }

        .data-item__icon {
          font-size: 11px;
          opacity: 0.6;
        }

        .data-item__value {
          color: rgba(51, 51, 51, 0.8);
          font-weight: 500;
          font-variant-numeric: tabular-nums;
        }

        .data-item__label {
          opacity: 0.5;
          text-transform: uppercase;
          font-size: 9px;
        }

        /* Separator dot */
        .data-separator {
          width: 3px;
          height: 3px;
          background: rgba(255, 107, 0, 0.3);
          border-radius: 50%;
        }

        /* === NAVIGATION === */
        nav.nav-wire {
          position: relative;
          display: flex;
          gap: 24px;
          align-items: center;
          z-index: 10;
        }

        .nav-wire-track {
          position: absolute;
          left: 0;
          right: 90px;
          bottom: -5px;
          height: 1px;
          background: rgba(42, 37, 32, 0.1);
        }

        .nav-wire-track::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: repeating-linear-gradient(
            90deg,
            rgba(255, 107, 0, 0.15) 0px,
            rgba(255, 107, 0, 0.15) 2px,
            transparent 2px,
            transparent 8px
          );
        }

        .nav-wire-fill {
          position: absolute;
          left: 0;
          bottom: -5px;
          height: 2px;
          width: 0;
          background: linear-gradient(90deg, rgba(255, 107, 0, 0.3), #FF6B00);
          box-shadow: 0 0 8px rgba(255, 107, 0, 0.4);
          border-radius: 1px;
        }

        .nav-wire-fill::after {
          content: '';
          position: absolute;
          right: -2px;
          top: 50%;
          transform: translateY(-50%);
          width: 5px;
          height: 5px;
          background: #FF6B00;
          border-radius: 50%;
          box-shadow: 0 0 6px rgba(255, 107, 0, 0.5);
        }

        nav a {
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: 11px; /* Slightly larger for readability */
          font-weight: 600; /* Bolder */
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-color, #333333); /* High contrast */
          text-decoration: none;
          padding: 4px 0;
          transition: color 0.25s ease;
        }

        nav a:hover {
          color: #333333;
        }

        nav a.active {
          color: #FF6B00;
        }

        .nav-resume {
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #FF6B00;
          padding: 7px 14px;
          border: 1px solid rgba(255, 107, 0, 0.4);
          border-radius: 4px;
          background: transparent;
          text-decoration: none;
          margin-left: 16px;
          transition: all 0.25s ease;
        }

        .nav-resume:hover {
          background: rgba(255, 107, 0, 0.08);
          border-color: #FF6B00;
        }

        /* === MOBILE === */
       @media (max-width: 1024px) {
  .header-data {
    display: none !important; /* Force hide */
  }
  
  .hud-matrix {
    display: none !important; /* Force hide */
  }

  nav.nav-wire {
    display: none !important;
  }
  
  .header-inner {
    justify-content: space-between; /* Keep brand left, hamburger right */
  }
}

        @media (max-width: 600px) {
          .header-inner {
            padding: 0 16px;
          }
        }
        /* === HAMBURGER ICON (Mobile Only) === */
.hamburger-icon {
  display: none;
  width: 44px;
  width: 44px;
  height: 44px;
  background: rgba(30, 27, 24, 0.85);
  border: 2px solid rgba(255, 107, 0, 0.35);
  border-radius: 0;
  color: #FF6B00;
  cursor: pointer;
  transition: all 0.2s ease;
  align-items: center;
  justify-content: center;
  position: relative;
  clip-path: polygon(
    0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%,
    8px 100%, 0 calc(100% - 8px)
  );
}

.hamburger-icon::after {
  content: '';
  position: absolute;
  top: 3px;
  right: 3px;
  width: 4px;
  height: 4px;
  background: #FF6B00;
  border-radius: 0;
  animation: hb-pulse 2s ease-in-out infinite;
}

@keyframes hb-pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

.hamburger-icon:hover,
.hamburger-icon:focus {
  background: rgba(255, 107, 0, 0.12);
  border-color: #FF6B00;
  box-shadow: 0 0 15px -3px rgba(255, 107, 0, 0.3);
  outline: none;
}

.hamburger-icon:active {
  transform: scale(0.92);
}

@media (max-width: 1024px) {
  .hamburger-icon {
    display: flex;
  }

  /* Hide desktop nav on mobile */
  .site-header nav {
    display: none;
  }
}
      `}</style>

      <div className="header-inner">
        {/* Brand */}
        <div className="brand-block">
          <span className="brand-mark">AS</span>
          <div className="brand-dots" aria-hidden="true">
            <span /><span /><span />
            <span /><span /><span />
          </div>
        </div>

        {/* HUD Matrix */}
        <div ref={matrixRef} className="hud-matrix" aria-hidden="true">
          <div className="hud-matrix-inner" />
        </div>

        {/* Real Data Display — Visible in Hero */}
        <div ref={dataRef} className="header-data" aria-hidden="true">
          {/* Time */}
          <div className="data-item">
            <span className="data-item__icon">◷</span>
            <span className="data-item__value">{currentTime}</span>
            <span className="data-item__label">{timezone}</span>
          </div>

          {continent && (
            <>
              <span className="data-separator" />
              {/* Continent */}
              <div className="data-item">
                <span className="data-item__icon">◎</span>
                <span className="data-item__value">{continent}</span>
              </div>
            </>
          )}
        </div>

        {/* Navigation */}
        <nav ref={navRef} className="nav-wire">
          <div className="nav-wire-track" />
          <div ref={wireRef} className="nav-wire-fill" />

          {SECTIONS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              ref={(el) => (navRefs.current[i] = el)}
              className={i === activeIndex ? "active" : ""}
            >
              {s.label}
            </a>
          ))}
        </nav>
        {/* NEW: Mobile Hamburger Icon (sibling to nav, not inside it) */}
        <button
          className="hamburger-icon"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileNavOpen}
        >
          <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Top bar — short, left-aligned with circuit notch */}
            <rect x="0" y="0" width="14" height="2.5" fill="#FF6B00" />
            <rect x="16" y="0" width="4" height="2.5" fill="#FF6B00" opacity="0.35" />
            {/* Middle bar — full width with angled cut */}
            <rect x="0" y="7.5" width="22" height="2.5" fill="#FF6B00" />
            <rect x="18" y="7.5" width="4" height="2.5" fill="rgba(30,27,24,0.85)" />
            {/* Bottom bar — offset right with dot */}
            <rect x="6" y="15" width="16" height="2.5" fill="#FF6B00" />
            <rect x="0" y="15" width="3" height="2.5" fill="#FF6B00" opacity="0.35" />
          </svg>
        </button>
      </div>
    </header>
   {/* ✅ IMPORTANT: MobileNav is now OUTSIDE the header stacking context */}
    <MobileNav
      isOpen={mobileNavOpen}
      onClose={() => setMobileNavOpen(false)}
      activeSection={SECTIONS[activeIndex]?.id}
      timeData={{
        time: currentTime,
        timezone,
        continent,
      }}
    />
  </>
);
};
export default Header;