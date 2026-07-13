import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { assistantAnswers, assistantFallback, assistantSuggestions } from '../data/demo.js';
import { useApp } from '../state/AppContext.jsx';

/* Render **bold** in canned answers */
function Rich({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return <>{parts.map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p))}</>;
}

export default function Assistant() {
  const { panel, setPanel } = useApp();
  const open = panel === 'assistant';
  const [msgs, setMsgs] = useState([
    { role: 'bot', text: 'Hi — I\'m the FlowScore copilot for this file. Ask me why Sharma Textiles scored **742**, whether the DSCR holds up, or what\'s behind any risk flag.' },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs, thinking, open]);

  const ask = (text) => {
    if (!text.trim() || thinking) return;
    setMsgs((m) => [...m, { role: 'user', text }]);
    setInput('');
    setThinking(true);
    const hit = assistantAnswers.find((a) => a.match.test(text));
    const reply = hit ? hit.reply : assistantFallback;
    setTimeout(() => {
      setThinking(false);
      setMsgs((m) => [...m, { role: 'bot', text: reply }]);
    }, 800 + Math.random() * 700);
  };

  return (
    <>
      {open && (
        <div className="assistant-panel">
          <div className="assistant-head">
            <div style={{
              width: 34, height: 34, borderRadius: 11, display: 'grid', placeItems: 'center',
              background: 'rgba(245,158,11,0.2)', color: 'var(--amber)',
            }}>
              <Icon name="sparkle" size={17} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>FlowScore Copilot</div>
              <div style={{ fontSize: 11, opacity: 0.75 }}>Grounded in this file's SHAP attribution</div>
            </div>
            <button onClick={() => setPanel(null)} style={{ color: '#fff', opacity: 0.8 }} aria-label="Close">
              <Icon name="x" size={16} />
            </button>
          </div>

          <div className="assistant-msgs" ref={scrollRef}>
            {msgs.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}><Rich text={m.text} /></div>
            ))}
            {thinking && (
              <div className="msg bot">
                <span className="typing-dots"><span /><span /><span /></span>
              </div>
            )}
          </div>

          <div className="suggest-row">
            {assistantSuggestions.map((s) => (
              <button key={s} className="chip" style={{ fontSize: 11.5, padding: '4px 10px' }} onClick={() => ask(s)}>{s}</button>
            ))}
          </div>

          <div className="assistant-input">
            <input
              className="input" placeholder="Ask about this decision…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ask(input)}
            />
            <button className="btn btn-amber" style={{ padding: '9px 13px' }} onClick={() => ask(input)} aria-label="Send">
              <Icon name="send" size={15} />
            </button>
          </div>
        </div>
      )}

      <button className="fab" onClick={() => setPanel(open ? null : 'assistant')} aria-label="AI assistant" data-tour="assistant">
        <Icon name={open ? 'x' : 'sparkle'} size={22} />
        {!open && <span className="spark">✦</span>}
      </button>
    </>
  );
}
