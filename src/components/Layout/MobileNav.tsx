import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "../../utils/gsap";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection?: string; // optional fallback
  timeData?: {
    time: string;
    timezone: string;
    continent: string;
  };
}

const SECTIONS = [
  { id: "about", label: "About", num: "01" },
  { id: "skills", label: "Skills", num: "02" },
  { id: "projects", label: "Projects", num: "03" },
  { id: "experience", label: "Experience", num: "04" },
  { id: "contact", label: "Contact", num: "05" },
];

function getHeaderOffset(): number {
  const header = document.querySelector(".site-header") as HTMLElement | null;
  return (header?.offsetHeight ?? 0) + 12;
}

function computeActiveSection(scrollY: number): string {
  const probeY = scrollY + getHeaderOffset() + 1;

  // Pick the last section whose top is above probeY
  let bestId = "";
  let bestTop = -Infinity;

  for (const s of SECTIONS) {
    const el = document.getElementById(s.id);
    if (!el) continue;
    const top = el.offsetTop;
    if (top <= probeY && top > bestTop) {
      bestTop = top;
      bestId = s.id;
    }
  }

  return bestId; // '' if none matched
}

const MobileNav: React.FC<MobileNavProps> = ({
  isOpen,
  onClose,
  activeSection = "",
  timeData,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const navItemsRef = useRef<HTMLUListElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const lockedScrollYRef = useRef<number>(0);
  const pendingScrollIdRef = useRef<string | null>(null);

  // Local active state (more reliable than ScrollTrigger on mobile)
  const [localActive, setLocalActive] = useState<string>("");

  const effectiveActive = useMemo(() => {
    return localActive || activeSection || "";
  }, [localActive, activeSection]);

  /* =====================================================
     Scroll lock that DOES NOT jump to top on mobile
     ===================================================== */
  useEffect(() => {
    if (isOpen) {
      const y = window.scrollY || window.pageYOffset || 0;
      lockedScrollYRef.current = y;

      document.body.style.position = "fixed";
      document.body.style.top = `-${y}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
    } else {
      const y = lockedScrollYRef.current;

      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      document.body.style.overflow = "";

      // restore exactly where user was (prevents “jump to Hero”)
      window.scrollTo(0, y);
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* =====================================================
     On open: compute active section from stored scrollY
     ===================================================== */
  useEffect(() => {
    if (!isOpen) return;
    const y = lockedScrollYRef.current;
    setLocalActive(computeActiveSection(y));
  }, [isOpen]);

  /* =====================================================
     Close on Escape
     ===================================================== */
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  /* =====================================================
     After close: perform pending scroll (reliable)
     ===================================================== */
  useEffect(() => {
    if (isOpen) return;

    const id = pendingScrollIdRef.current;
    if (!id) return;
    pendingScrollIdRef.current = null;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (!el) return;

        const top =
          el.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }, [isOpen]);

  /* =====================================================
     GSAP open animation (only when opening)
     ===================================================== */
  useEffect(() => {
    if (!isOpen) return;
    if (!overlayRef.current) return;

    const backdrop = backdropRef.current;
    const drawer = drawerRef.current;
    const navItems =
      navItemsRef.current?.querySelectorAll(".mobile-nav-item") || [];
    const footer = footerRef.current;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set([backdrop, drawer], { opacity: 1, x: 0 });
        gsap.set(navItems, { opacity: 1, y: 0 });
        gsap.set(footer, { opacity: 1 });
        return;
      }

      const tl = gsap.timeline();
      tl.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" },
        0
      );
      tl.fromTo(
        drawer,
        { x: "100%" },
        { x: "0%", duration: 0.35, ease: "power3.out" },
        0.05
      );
      tl.fromTo(
        navItems,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: "power2.out" },
        0.18
      );
      tl.fromTo(
        footer,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" },
        0.35
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [isOpen]);

  const handleNavClick = (sectionId: string) => {
    // Update highlight immediately (no more “About stuck”)
    setLocalActive(sectionId);

    // Then close and scroll after close
    pendingScrollIdRef.current = sectionId;
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="mobile-nav-overlay"
      role="dialog"
      aria-modal="true"
    >
      <style>{`
        .mobile-nav-overlay {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          display: flex;
          justify-content: flex-end;
        }
        .mobile-nav-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(15, 13, 11, 0.85);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }

        /* ═══ MACHINERY WINDOW DRAWER ═══ */
        .mobile-nav-drawer {
          position: relative;
          width: 300px;
          max-width: 85vw;
          height: 100%;
          background: rgba(28, 25, 22, 0.98);
          border-left: 2px solid rgba(255, 107, 0, 0.4);
          box-shadow:
            -20px 0 60px -10px rgba(0, 0, 0, 0.7),
            -3px 0 0 0 rgba(255, 107, 0, 0.08);
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          overflow-x: hidden;
        }

        /* Scan-line texture */
        .mobile-nav-drawer::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(255, 107, 0, 0.015) 3px,
            rgba(255, 107, 0, 0.015) 4px
          );
          pointer-events: none;
          z-index: 1;
        }

        /* Orange accent bar — top */
        .mobile-nav-drawer::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #FF6B00 0%, rgba(255,107,0,0.4) 60%, transparent);
          z-index: 5;
        }

        /* ═══ CLOSE — Angular machinery ═══ */
        .mobile-nav-close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 40px;
          height: 40px;
          background: rgba(255, 107, 0, 0.06);
          border: 2px solid rgba(255, 107, 0, 0.3);
          border-radius: 0;
          color: #FF6B00;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          z-index: 10;
          transition: all 0.15s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));
        }
        .mobile-nav-close:active {
          background: rgba(255, 107, 0, 0.2);
          transform: scale(0.9);
        }

        .mobile-nav-content {
          flex: 1;
          padding: 72px 20px 20px;
          display: flex;
          flex-direction: column;
          position: relative;
          z-index: 2;
        }

        /* ═══ HUD TITLE ═══ */
        .mobile-nav-title {
          font-family: var(--font-mono, monospace);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #FF6B00;
          margin-bottom: 20px;
          padding: 8px 12px;
          border: 1px solid rgba(255, 107, 0, 0.2);
          border-left: 3px solid #FF6B00;
          background: rgba(255, 107, 0, 0.04);
        }
        .mobile-nav-title::before {
          content: '[SYS] ';
          opacity: 0.5;
        }

        .mobile-nav-list { list-style: none; padding: 0; margin: 0; }
        .mobile-nav-item { margin-bottom: 3px; }

        /* ═══ NAV LINKS — Machinery frames ═══ */
        .mobile-nav-link {
          width: 100%;
          display: flex;
          align-items: center;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.015);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-left: 3px solid transparent;
          border-radius: 0;
          font-family: var(--font-mono, monospace);
          font-size: 14px;
          font-weight: 600;
          color: rgba(200, 190, 180, 0.5);
          text-align: left;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: all 0.15s ease;
          position: relative;
        }
        .mobile-nav-link:active {
          transform: translateX(4px);
        }

        /* Active = machinery highlight */
        .mobile-nav-link.active {
          background: rgba(255, 107, 0, 0.08);
          border-color: rgba(255, 107, 0, 0.15);
          border-left: 3px solid #FF6B00;
          color: #FF6B00;
          box-shadow:
            inset 0 0 20px -10px rgba(255, 107, 0, 0.15),
            0 0 12px -4px rgba(255, 107, 0, 0.1);
        }
        .mobile-nav-link.active::after {
          content: '▸';
          position: absolute;
          right: 14px;
          font-size: 14px;
          color: rgba(255, 107, 0, 0.5);
        }

        .mobile-nav-num {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          font-weight: 700;
          color: rgba(255, 107, 0, 0.3);
          margin-right: 12px;
          min-width: 28px;
          letter-spacing: 0.05em;
        }
        .mobile-nav-link.active .mobile-nav-num {
          color: rgba(255, 107, 0, 0.8);
        }

        /* ═══ CIRCUIT-LINE DIVIDER ═══ */
        .mobile-nav-divider {
          height: 2px;
          margin: 20px 0;
          position: relative;
          background: rgba(255, 107, 0, 0.08);
        }
        .mobile-nav-divider::before {
          content: '';
          position: absolute;
          left: 0; top: -1px;
          width: 40%;
          height: 4px;
          background: linear-gradient(90deg, #FF6B00, rgba(255,107,0,0.3) 60%, transparent);
        }
        .mobile-nav-divider::after {
          content: '◆';
          position: absolute;
          left: 40%; top: -6px;
          font-size: 8px;
          color: rgba(255, 107, 0, 0.4);
        }

        /* ═══ FOOTER — Status readout ═══ */
        .mobile-nav-footer {
          margin-top: auto;
          padding: 16px 12px;
          border-top: 1px solid rgba(255, 107, 0, 0.08);
          background: rgba(0, 0, 0, 0.15);
        }
        .mobile-nav-time,
        .mobile-nav-location {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          color: rgba(180, 170, 160, 0.4);
          display: flex;
          gap: 8px;
          margin-bottom: 8px;
          letter-spacing: 0.05em;
        }
        .mobile-nav-time span:first-child,
        .mobile-nav-location span:first-child {
          color: rgba(255, 107, 0, 0.4);
          font-weight: 700;
        }
      `}</style>

      <div
        ref={backdropRef}
        className="mobile-nav-backdrop"
        onClick={onClose}
      />

      <div ref={drawerRef} className="mobile-nav-drawer">
        <button
          type="button"
          className="mobile-nav-close"
          onClick={onClose}
          aria-label="Close navigation"
        >
          ✕
        </button>

        <div className="mobile-nav-content">
          <h2 className="mobile-nav-title">Navigation</h2>

          <ul ref={navItemsRef} className="mobile-nav-list">
            {SECTIONS.map((s) => (
              <li key={s.id} className="mobile-nav-item">
                <button
                  type="button"
                  className={`mobile-nav-link ${
                    effectiveActive === s.id ? "active" : ""
                  }`}
                  onClick={() => handleNavClick(s.id)}
                >
                  <span className="mobile-nav-num">{s.num}.</span>
                  {s.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="mobile-nav-divider" />

          <div ref={footerRef} className="mobile-nav-footer">
            {timeData && (
              <>
                <div className="mobile-nav-time">
                  <span>◷</span>
                  <span>
                    {timeData.time} {timeData.timezone}
                  </span>
                </div>
                <div className="mobile-nav-location">
                  <span>◎</span>
                  <span>{timeData.continent}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
