import { useState } from 'react';
import { Video, Mic, MicOff, VideoOff, Phone, Monitor, MessageSquare, FileText } from 'lucide-react';

export default function VideoConsult() {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [inCall, setInCall] = useState(false);

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Video Consultation</h1>
        <p>HIPAA-compliant video calls — powered by Daily.co</p>
      </div>

      <div className="grid-2" style={{ gridTemplateColumns: '2fr 1fr' }}>
        {/* Video Area */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="video-container" style={{ minHeight: 420 }}>
            {!inCall ? (
              <div className="video-placeholder">
                <Video size={48} style={{ opacity: 0.2 }} />
                <div style={{ fontSize: 16, fontWeight: 600 }}>Ready to Start Consultation</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', maxWidth: 300, textAlign: 'center' }}>
                  Patient: <strong>Sarah Johnson</strong><br />
                  Reason: Follow-up checkup<br />
                  Scheduled: 9:00 AM
                </div>
                <button className="btn btn-primary btn-lg mt-3" onClick={() => setInCall(true)}>
                  <Video size={18} /> Start Video Call
                </button>
              </div>
            ) : (
              <>
                {/* Remote video (patient) */}
                <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, #0f172a, #1e293b)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 64, marginBottom: 8 }}>👩</div>
                    <div style={{ fontSize: 14, color: 'var(--text-primary)' }}>Sarah Johnson</div>
                    <div style={{ fontSize: 11, color: '#34d399', marginTop: 4 }}>● Connected</div>
                  </div>
                </div>

                {/* Self view */}
                <div style={{
                  position: 'absolute', bottom: 70, right: 16, width: 160, height: 120,
                  borderRadius: 12, background: '#1e293b', border: '2px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden',
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 28 }}>👨‍⚕️</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>You</div>
                  </div>
                </div>

                {/* Call timer */}
                <div style={{
                  position: 'absolute', top: 16, left: 16, padding: '6px 12px',
                  background: 'rgba(0,0,0,0.7)', borderRadius: 8,
                  fontSize: 12, color: '#f87171', fontWeight: 600,
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#f87171', animation: 'pulse 1.5s infinite' }} />
                  12:34
                </div>

                {/* HIPAA badge */}
                <div style={{
                  position: 'absolute', top: 16, right: 16, padding: '4px 10px',
                  background: 'rgba(20,184,166,0.15)', borderRadius: 6, border: '1px solid rgba(20,184,166,0.3)',
                  fontSize: 10, color: '#14b8a6',
                }}>
                  🔒 HIPAA Encrypted
                </div>

                {/* Controls */}
                <div className="video-controls">
                  <button className="video-btn" style={{ background: micOn ? 'rgba(255,255,255,0.15)' : '#f87171' }} onClick={() => setMicOn(!micOn)}>
                    {micOn ? <Mic size={18} color="#fff" /> : <MicOff size={18} color="#fff" />}
                  </button>
                  <button className="video-btn" style={{ background: camOn ? 'rgba(255,255,255,0.15)' : '#f87171' }} onClick={() => setCamOn(!camOn)}>
                    {camOn ? <Video size={18} color="#fff" /> : <VideoOff size={18} color="#fff" />}
                  </button>
                  <button className="video-btn" style={{ background: 'rgba(255,255,255,0.15)' }}>
                    <Monitor size={18} color="#fff" />
                  </button>
                  <button className="video-btn" style={{ background: '#f87171' }} onClick={() => setInCall(false)}>
                    <Phone size={18} color="#fff" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Side Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Patient Info */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>Patient Info</div>
            <div className="flex items-center gap-3 mb-3">
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(56,189,248,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>👩</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Sarah Johnson</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Female · 32 years · ID: P-001</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { label: 'Blood Pressure', value: '120/80 mmHg' },
                { label: 'Last Visit', value: 'Mar 5, 2026' },
                { label: 'Allergies', value: 'Penicillin' },
                { label: 'Active Meds', value: 'Amoxicillin 500mg' },
              ].map(v => (
                <div key={v.label} className="flex justify-between" style={{ fontSize: 12, padding: '4px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{v.label}</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{v.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>Quick Actions</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button className="btn btn-secondary w-full"><FileText size={14} /> Open EHR Record</button>
              <button className="btn btn-secondary w-full"><MessageSquare size={14} /> Send Message</button>
              <button className="btn w-full" style={{ background: 'rgba(251,146,60,0.12)', color: '#fb923c', borderColor: 'rgba(251,146,60,0.3)' }}>
                💊 Write Prescription
              </button>
              <button className="btn w-full" style={{ background: 'rgba(244,114,182,0.12)', color: '#f472b6', borderColor: 'rgba(244,114,182,0.3)' }}>
                🧪 Order Lab Test
              </button>
            </div>
          </div>

          {/* Notes */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 10 }}>Consultation Notes</div>
            <textarea className="form-textarea" placeholder="Type consultation notes here..." style={{ minHeight: 100 }} />
            <button className="btn btn-primary btn-sm mt-2">Save Notes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
