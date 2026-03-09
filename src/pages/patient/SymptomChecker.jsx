import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, AlertTriangle, Stethoscope, Pill, Calendar, Info, Sparkles } from 'lucide-react';

const SYMPTOM_RESPONSES = {
  headache: {
    text: "Based on your symptoms, here's my preliminary assessment:",
    assessment: "Tension-type Headache",
    severity: "Mild-Moderate",
    suggestions: [
      "Rest in a quiet, dark room",
      "Stay hydrated — drink plenty of water",
      "Over-the-counter pain relief: Ibuprofen 200mg or Acetaminophen 500mg",
      "Apply a cold or warm compress to forehead/neck",
    ],
    warning: "Seek immediate medical attention if headache is sudden/severe, accompanied by fever, stiff neck, confusion, or vision changes.",
    followUp: "If symptoms persist more than 48 hours, I recommend booking a video consultation with a doctor.",
    drugs: ["Ibuprofen 200mg", "Acetaminophen 500mg"],
  },
  fever: {
    text: "I've analyzed your symptoms. Here's what I found:",
    assessment: "Possible Upper Respiratory Infection",
    severity: "Moderate",
    suggestions: [
      "Monitor temperature regularly — document readings",
      "Stay hydrated with water, broth, and electrolytes",
      "Rest is essential for recovery",
      "Acetaminophen 500mg every 6 hours for fever reduction",
    ],
    warning: "Seek emergency care if fever exceeds 103°F (39.4°C), lasts more than 3 days, or is accompanied by difficulty breathing.",
    followUp: "I recommend booking a telemedicine consultation to confirm diagnosis and get a prescription if needed.",
    drugs: ["Acetaminophen 500mg", "Amoxicillin 500mg"],
  },
  stomach: {
    text: "Analyzing your digestive symptoms:",
    assessment: "Possible Gastritis / Acid Reflux",
    severity: "Mild-Moderate",
    suggestions: [
      "Avoid spicy, fried, and acidic foods temporarily",
      "Eat smaller, more frequent meals",
      "OTC antacid: Omeprazole 20mg once daily before breakfast",
      "Elevate head when sleeping to reduce reflux",
    ],
    warning: "Seek urgent care if you experience severe abdominal pain, bloody stool, persistent vomiting, or unintended weight loss.",
    followUp: "If symptoms persist beyond 2 weeks, schedule a consultation for further evaluation.",
    drugs: ["Omeprazole 20mg", "Famotidine 20mg"],
  },
};

const DEFAULT_RESPONSE = {
  text: "Thank you for describing your symptoms. Here's a general assessment:",
  assessment: "Further Evaluation Recommended",
  severity: "To be determined",
  suggestions: [
    "Keep a symptom diary — note timing, triggers, and severity",
    "Ensure adequate rest and hydration",
    "Avoid self-medicating without professional guidance",
    "Consider booking a video consultation for a proper diagnosis",
  ],
  warning: "This AI assessment is not a substitute for professional medical advice. If symptoms are severe or worsening, seek immediate medical attention.",
  followUp: "I recommend scheduling a telemedicine appointment for a thorough evaluation.",
  drugs: [],
};

function getResponse(msg) {
  const lower = msg.toLowerCase();
  if (lower.includes('headache') || lower.includes('head') || lower.includes('migraine')) return SYMPTOM_RESPONSES.headache;
  if (lower.includes('fever') || lower.includes('temperature') || lower.includes('cold') || lower.includes('cough') || lower.includes('flu')) return SYMPTOM_RESPONSES.fever;
  if (lower.includes('stomach') || lower.includes('nausea') || lower.includes('digest') || lower.includes('acid') || lower.includes('vomit')) return SYMPTOM_RESPONSES.stomach;
  return DEFAULT_RESPONSE;
}

export default function SymptomChecker() {
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content: "Hello! I'm your AI health assistant powered by advanced medical knowledge. Describe your symptoms and I'll provide a preliminary assessment.\n\n⚠️ This is not a substitute for professional medical advice.",
      time: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input.trim(), time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const resp = getResponse(userMsg.content);
      setTyping(false);
      setMessages(prev => [...prev, { role: 'bot', content: resp.text, assessment: resp, time: new Date() }]);
    }, 1500);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="flex items-center gap-3">
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg, #a78bfa, #38bdf8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={20} style={{ color: '#fff' }} />
          </div>
          <div>
            <h1>AI Symptom Checker</h1>
            <p>Describe symptoms for a preliminary AI-powered assessment</p>
          </div>
        </div>
      </div>

      <div className="grid-3">
        {/* Chat column — spans 2 */}
        <div className="card" style={{ gridColumn: 'span 2', padding: 0, display: 'flex', flexDirection: 'column', height: 600 }}>
          {/* Messages */}
          <div ref={scrollRef} style={{ flex: 1, overflow: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                  background: msg.role === 'user' ? 'rgba(20,184,166,0.15)' : 'rgba(167,139,250,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {msg.role === 'user' ? <User size={14} style={{ color: '#14b8a6' }} /> : <Bot size={14} style={{ color: '#a78bfa' }} />}
                </div>

                <div style={{ maxWidth: '75%' }}>
                  <div style={{
                    padding: '10px 14px', borderRadius: 12, fontSize: 13, lineHeight: 1.6,
                    background: msg.role === 'user' ? 'var(--accent-teal)' : 'var(--bg-hover)',
                    color: msg.role === 'user' ? '#000' : 'var(--text-primary)',
                    borderBottomRightRadius: msg.role === 'user' ? 4 : 12,
                    borderBottomLeftRadius: msg.role === 'bot' ? 4 : 12,
                    whiteSpace: 'pre-wrap',
                  }}>
                    {msg.content}
                  </div>

                  {/* Assessment card */}
                  {msg.assessment && msg.assessment.assessment && (
                    <div style={{ marginTop: 10, padding: 16, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12 }}>
                      <div className="flex items-center gap-2 mb-3">
                        <Stethoscope size={16} style={{ color: '#a78bfa' }} />
                        <span style={{ fontSize: 14, fontWeight: 700 }}>AI Assessment</span>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
                        <div style={{ padding: 10, background: 'var(--bg-primary)', borderRadius: 8 }}>
                          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>LIKELY CONDITION</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: '#38bdf8' }}>{msg.assessment.assessment}</div>
                        </div>
                        <div style={{ padding: 10, background: 'var(--bg-primary)', borderRadius: 8 }}>
                          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>SEVERITY</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: '#fb923c' }}>{msg.assessment.severity}</div>
                        </div>
                      </div>

                      <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Recommendations:</div>
                      <ul style={{ fontSize: 12, color: 'var(--text-secondary)', paddingLeft: 16, marginBottom: 12 }}>
                        {msg.assessment.suggestions.map((s, j) => <li key={j} style={{ marginBottom: 4 }}>{s}</li>)}
                      </ul>

                      {msg.assessment.drugs.length > 0 && (
                        <div className="flex gap-2 flex-wrap mb-3">
                          {msg.assessment.drugs.map(d => (
                            <span key={d} className="badge badge-orange" style={{ fontSize: 11 }}>
                              <Pill size={10} style={{ marginRight: 4 }} /> {d}
                            </span>
                          ))}
                        </div>
                      )}

                      <div style={{ padding: 10, background: 'rgba(248,113,113,0.08)', borderRadius: 8, border: '1px solid rgba(248,113,113,0.2)', marginBottom: 10 }}>
                        <div className="flex items-center gap-2" style={{ fontSize: 12, color: '#f87171' }}>
                          <AlertTriangle size={13} /> <strong>Warning</strong>
                        </div>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{msg.assessment.warning}</p>
                      </div>

                      <div className="flex gap-2">
                        <button className="btn btn-sm btn-primary"><Calendar size={12} /> Book Consultation</button>
                        <button className="btn btn-sm btn-secondary"><Pill size={12} /> View in Pharmacy</button>
                      </div>
                    </div>
                  )}

                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4, textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                    {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-center gap-2" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                <Bot size={14} style={{ color: '#a78bfa' }} />
                <span style={{ animation: 'pulse 1.5s infinite' }}>Analyzing symptoms…</span>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ padding: 16, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
            <input
              className="form-input"
              placeholder="Describe your symptoms… (e.g., 'I have a headache and mild fever since yesterday')"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              style={{ flex: 1 }}
            />
            <button className="btn btn-primary" onClick={handleSend} disabled={!input.trim()}>
              <Send size={14} />
            </button>
          </div>
        </div>

        {/* Info Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <div className="flex items-center gap-2 mb-3">
              <Info size={16} style={{ color: '#38bdf8' }} />
              <h3 style={{ fontSize: 14, fontWeight: 600 }}>How It Works</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { step: '1', text: 'Describe your symptoms in natural language' },
                { step: '2', text: 'AI analyzes against medical knowledge base' },
                { step: '3', text: 'Receive preliminary assessment & suggestions' },
                { step: '4', text: 'Book a consultation for confirmed diagnosis' },
              ].map(s => (
                <div key={s.step} className="flex items-center gap-3">
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(56,189,248,0.12)', color: '#38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                    {s.step}
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Try Asking About</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                'I have a persistent headache',
                'Fever and cough for 2 days',
                'Stomach pain after eating',
                'Feeling dizzy and fatigued',
              ].map(q => (
                <button key={q} onClick={() => { setInput(q); }}
                  style={{
                    padding: '8px 12px', borderRadius: 8, border: '1px solid var(--border)',
                    background: 'var(--bg-primary)', color: 'var(--text-secondary)',
                    fontSize: 12, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit',
                    transition: 'all 0.15s',
                  }}
                  onMouseOver={e => e.target.style.borderColor = 'var(--accent-teal)'}
                  onMouseOut={e => e.target.style.borderColor = 'var(--border)'}
                >
                  "{q}"
                </button>
              ))}
            </div>
          </div>

          <div className="card" style={{ background: 'rgba(248,113,113,0.04)', borderColor: 'rgba(248,113,113,0.15)' }}>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle size={14} style={{ color: '#f87171' }} />
              <h3 style={{ fontSize: 13, fontWeight: 600, color: '#f87171' }}>Disclaimer</h3>
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              This AI tool provides preliminary health assessments only and is <strong>not a substitute</strong> for professional medical advice, diagnosis, or treatment. Always consult a licensed healthcare provider.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
