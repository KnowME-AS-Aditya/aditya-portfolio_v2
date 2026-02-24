import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer
      className="site-footer"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center' as const,
        minHeight: '100px',
        padding: '40px 24px',
        borderTop: '1px solid rgba(255, 107, 0, 0.12)',
        background: 'linear-gradient(180deg, rgba(28, 25, 22, 0.6), rgba(20, 18, 16, 0.9))',
        fontFamily: 'var(--font-heading)',
        overflow: 'visible',
      }}
    >
      {/* ── Cyberpunk dashed top line ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-1px',
          left: '10%',
          right: '10%',
          height: '1px',
          background: 'repeating-linear-gradient(90deg, #FF6B00 0px, #FF6B00 6px, transparent 6px, transparent 12px)',
          opacity: 0.25,
          pointerEvents: 'none',
        }}
      />

      {/* ── Section label ── */}
      <div
        style={{
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: '8px',
          letterSpacing: '0.2em',
          color: '#FF6B00',
          opacity: 0.4,
          marginBottom: '14px',
        }}
      >
        // SYS.EOF
      </div>

      <div style={{ lineHeight: 1.6 }}>
        <div
          style={{
            fontSize: 'clamp(13px, 2vw, 16px)',
            fontWeight: 600,
            letterSpacing: '0.01em',
            color: '#E8E0D8',
            fontFamily: 'var(--font-heading)',
            marginBottom: '8px',
          }}
        >
          Designed &amp; Built by Aditya Ranjan Sahoo
        </div>
        <div
          style={{
            fontSize: 'clamp(12px, 1.8vw, 14px)',
            fontWeight: 500,
            letterSpacing: '0.015em',
            color: 'rgba(200, 190, 180, 0.5)',
            fontFamily: 'var(--font-heading)',
          }}
        >
          &copy; {new Date().getFullYear()}
        </div>
      </div>

      {/* ── Bottom glyph row ── */}
      <div
        aria-hidden="true"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '16px',
        }}
      >
        <span style={{
          width: '4px', height: '4px', borderRadius: '50%',
          background: '#FF6B00', opacity: 0.5,
        }} />
        <span style={{
          width: '30px', height: '1px',
          background: 'rgba(255, 107, 0, 0.2)',
        }} />
        <span style={{
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: '7px', letterSpacing: '2px',
          color: '#FF6B00', opacity: 0.25,
        }}>
          {'\u25C7\u25C7\u25C7'}
        </span>
        <span style={{
          width: '30px', height: '1px',
          background: 'rgba(255, 107, 0, 0.2)',
        }} />
        <span style={{
          width: '4px', height: '4px', borderRadius: '50%',
          background: '#FF6B00', opacity: 0.5,
        }} />
      </div>
    </footer>
  );
};

export default Footer;