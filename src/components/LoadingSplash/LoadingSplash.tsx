import React, { useEffect, useState } from 'react';

type Props = { onDone: () => void; duration?: number };

const CHARS = '!<>-_\\/[]{}—=+*^?#_';

const ScrambleText: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;

    timeout = setTimeout(() => {
      let iteration = 0;
      interval = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return text[index];
              }
              return CHARS[Math.floor(Math.random() * CHARS.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
          clearInterval(interval);
        }

        iteration += 1 / 3;
      }, 30);
    }, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, delay]);

  // Prevent layout shift by rendering invisible original text before delay
  return <span>{displayText || <span style={{ opacity: 0 }}>{text}</span>}</span>;
};

const BOOT_LOGS = [
  "┌───────────────────────────────┐",
  "│ INITIALIZING NEURAL LINK... [OK]   ← MQTT client connecting",
  "│ BYPASSING SECURITY PROTOCOLS... [OK] ← SSL/TLS handshake",
  "│ MOUNTING KERNEL MODULES... [OK]    ← RPi driver load",
  "│ ────────────────────────────────",
  "│ SYSTEM ALIGNED. WELCOME.",
  "└───────────────────────────────┘",
];

const BootSequence: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < BOOT_LOGS.length) {
        currentLog++;
        setLogs(BOOT_LOGS.slice(0, currentLog));
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="boot-sequence" aria-hidden="true">
      <style>{`
        .boot-sequence {
          margin-top: 32px;
          font-family: var(--font-mono, 'Source Code Pro', monospace);
          font-size: 11px;
          color: var(--accent);
          text-align: left;
          width: 100%;
          max-width: 320px;
          height: 80px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          line-height: 1.6;
        }
        .boot-log-line {
          opacity: 0.85;
          margin-bottom: 2px;
        }
        .boot-log-ok {
          color: #8A8078;
          margin-left: 6px;
        }
        .blink-cursor {
          animation: blink 1s step-end infinite;
          display: inline-block;
          width: 8px;
          height: 14px;
          background-color: var(--accent);
          vertical-align: middle;
          margin-left: 4px;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {logs.map((log, i) => (
        <div key={i} className="boot-log-line" style={{ whiteSpace: 'pre-wrap' }}>
          {log}
        </div>
      ))}
      {logs.length < BOOT_LOGS.length && (
        <div className="boot-log-line">
          <span className="blink-cursor" />
        </div>
      )}
    </div>
  );
};

const LoadingSplash: React.FC<Props> = ({ onDone, duration = 3000 }) => {
  useEffect(() => {
    if (typeof window === 'undefined') { onDone(); return; }
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { onDone(); return; }

    // Extend duration slightly if needed to ensure animation completes before unmounting
    const t = window.setTimeout(() => onDone(), duration);
    return () => window.clearTimeout(t);
  }, [onDone, duration]);

  return (
    <div className="loading-splash" role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="loading-brand">
        <div className="brand-title">
          <ScrambleText text="Aditya's" delay={100} />
        </div>
        <div className="brand-sub">
          <ScrambleText text="Portfolio" delay={400} />
        </div>
      </div>

      <BootSequence />
    </div>
  );
};

export default LoadingSplash;
