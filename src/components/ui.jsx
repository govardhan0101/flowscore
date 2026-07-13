import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { useApp } from '../state/AppContext.jsx';

/* ---------- Animated number (count-up on first view) ---------- */
export function AnimatedNumber({ value, decimals = 0, prefix = '', suffix = '', duration = 1100, className = '' }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return;
      started.current = true;
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(value * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref} className={`num ${className}`}>
      {prefix}{display.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  );
}

/* ---------- Toast stack ---------- */
const TONE = {
  info: { icon: 'info', bg: 'var(--blue-soft)', fg: 'var(--blue)' },
  success: { icon: 'check', bg: 'var(--green-soft)', fg: 'var(--s2)' },
  warn: { icon: 'alert', bg: 'var(--amber-soft)', fg: 'var(--status-warn)' },
  error: { icon: 'alert', bg: 'var(--red-soft)', fg: 'var(--status-critical)' },
  ai: { icon: 'sparkle', bg: 'var(--amber-soft)', fg: 'var(--amber)' },
};

export function ToastStack() {
  const { toasts, dismissToast } = useApp();
  return (
    <div className="toast-stack">
      {toasts.map((t) => {
        const tone = TONE[t.tone] || TONE.info;
        return (
          <div key={t.id} className={`toast ${t.leaving ? 'leaving' : ''}`} role="status">
            <div className="toast-icon" style={{ background: tone.bg, color: tone.fg }}>
              <Icon name={tone.icon} size={14} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="toast-title">{t.title}</div>
              {t.body && <div className="toast-body">{t.body}</div>}
            </div>
            <button onClick={() => dismissToast(t.id)} style={{ color: 'var(--ink-3)', marginLeft: 'auto' }} aria-label="Dismiss">
              <Icon name="x" size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Modal ---------- */
export function Modal({ open, onClose, title, children, actions, icon, tone = 'var(--blue)' }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-body">
          {icon && (
            <div style={{
              width: 44, height: 44, borderRadius: 13, display: 'grid', placeItems: 'center',
              background: 'var(--surface-press)', color: tone, marginBottom: 14,
            }}>
              <Icon name={icon} size={21} />
            </div>
          )}
          <div className="modal-title">{title}</div>
          <div className="modal-desc">{children}</div>
        </div>
        {actions && <div className="modal-actions">{actions}</div>}
      </div>
    </div>
  );
}

/* ---------- Empty state ---------- */
export function EmptyState({ icon = 'search', title, sub, action }) {
  return (
    <div className="empty fade-up">
      <div className="empty-icon"><Icon name={icon} size={26} /></div>
      <h4>{title}</h4>
      {sub && <p>{sub}</p>}
      {action && <div style={{ marginTop: 14 }}>{action}</div>}
    </div>
  );
}

/* ---------- Score ring (SVG, animated draw) ---------- */
export function ScoreRing({ score, max = 1000, size = 190, label }) {
  const [p, setP] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setP(score / max), 150); io.disconnect(); }
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [score, max]);

  const r = (size - 22) / 2;
  const c = 2 * Math.PI * r;
  const arc = 0.78; // 280° sweep
  const rot = 90 + (360 * (1 - arc)) / 2;

  return (
    <div className="ring-wrap" ref={ref} style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: `rotate(${rot}deg)` }}>
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--amber)" />
            <stop offset="100%" stopColor="var(--green)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-press)"
          strokeWidth="13" strokeLinecap="round"
          strokeDasharray={`${c * arc} ${c}`} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="url(#ringGrad)"
          strokeWidth="13" strokeLinecap="round"
          strokeDasharray={`${c * arc * p} ${c}`}
          style={{ transition: 'stroke-dasharray 1400ms cubic-bezier(0.3, 0.7, 0.2, 1)' }} />
      </svg>
      <div className="ring-value">
        <div className="v"><AnimatedNumber value={score} duration={1400} /></div>
        {label && <div className="cap">{label}</div>}
      </div>
    </div>
  );
}

/* ---------- Skeleton block ---------- */
export function Skeleton({ w = '100%', h = 14, style }) {
  return <div className="skeleton" style={{ width: w, height: h, ...style }} />;
}

/* ---------- Typewriter hook ---------- */
export function useTypewriter(fullText, speed = 8, startDelay = 300, enabled = true) {
  const [len, setLen] = useState(0);
  useEffect(() => {
    if (!enabled) { setLen(fullText.length); return; }
    setLen(0);
    let i = 0;
    let timer;
    const start = setTimeout(function type() {
      timer = setInterval(() => {
        i += 1 + Math.floor(Math.random() * 3);
        setLen(Math.min(i, fullText.length));
        if (i >= fullText.length) clearInterval(timer);
      }, speed);
    }, startDelay);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, [fullText, speed, startDelay, enabled]);
  return { text: fullText.slice(0, len), done: len >= fullText.length };
}
