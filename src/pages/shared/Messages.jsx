import { useState } from 'react';
import { Send } from 'lucide-react';
import { MESSAGES } from '../../data/mockData';

const CONTACTS = [
  { id: 'c1', name: 'Dr. Michael Chen', role: 'General Medicine', avatar: '👨‍⚕️', online: true, lastMsg: 'Yes, continue for 5 more days.', time: '2:48 PM' },
  { id: 'c2', name: 'Lab Department', role: 'Lab Services', avatar: '🔬', online: true, lastMsg: 'Your CBC results are ready.', time: '11:00 AM' },
  { id: 'c3', name: 'Pharmacy', role: 'Pharmacy Support', avatar: '💊', online: false, lastMsg: 'Your order has been shipped.', time: 'Yesterday' },
];

export default function Messages() {
  const [activeContact, setActiveContact] = useState('c1');
  const [newMsg, setNewMsg] = useState('');
  const [msgs, setMsgs] = useState(MESSAGES);

  const handleSend = () => {
    if (!newMsg.trim()) return;
    setMsgs([...msgs, { id: `m${msgs.length + 1}`, from: 'Sarah Johnson', to: 'Dr. Michael Chen', text: newMsg, time: 'Just now', date: '2026-03-06', read: true }]);
    setNewMsg('');
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Messages</h1>
        <p>Secure in-app messaging — powered by Stream Chat (HIPAA)</p>
      </div>

      <div className="card" style={{ padding: 0, display: 'flex', height: 520, overflow: 'hidden' }}>
        {/* Contacts List */}
        <div style={{ width: 280, borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
            <input className="form-input" placeholder="Search conversations..." style={{ fontSize: 12 }} />
          </div>
          <div style={{ flex: 1, overflow: 'auto' }}>
            {CONTACTS.map(c => (
              <div
                key={c.id}
                onClick={() => setActiveContact(c.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px',
                  cursor: 'pointer', borderBottom: '1px solid var(--border)',
                  background: activeContact === c.id ? 'rgba(20,184,166,0.06)' : 'transparent',
                  borderLeft: activeContact === c.id ? '2px solid var(--accent-teal)' : '2px solid transparent',
                }}
              >
                <div style={{ position: 'relative' }}>
                  <span style={{ fontSize: 24 }}>{c.avatar}</span>
                  {c.online && <div style={{ position: 'absolute', bottom: 0, right: -2, width: 8, height: 8, borderRadius: '50%', background: '#34d399', border: '2px solid var(--bg-card)' }} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{c.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.lastMsg}</div>
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', flexShrink: 0 }}>{c.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Chat Header */}
          <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 22 }}>👨‍⚕️</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Dr. Michael Chen</div>
              <div style={{ fontSize: 11, color: '#34d399' }}>● Online</div>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {msgs.filter(m => m.from === 'Dr. Michael Chen' || m.to === 'Dr. Michael Chen').map(m => (
              <div key={m.id} className={`chat-bubble ${m.from === 'Sarah Johnson' ? 'sent' : 'received'}`}>
                {m.text}
                <div style={{ fontSize: 10, marginTop: 4, opacity: 0.6 }}>{m.time}</div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="chat-input-row">
            <input
              className="form-input"
              placeholder="Type a message..."
              value={newMsg}
              onChange={e => setNewMsg(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button className="btn btn-primary" onClick={handleSend}><Send size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
