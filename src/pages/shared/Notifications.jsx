import { useState } from 'react';
import { Bell, Calendar, FlaskConical, Pill, MessageSquare, FileText, CheckCheck, Trash2 } from 'lucide-react';
import { NOTIFICATIONS } from '../../data/mockData';

const TYPE_CONFIG = {
  appointment: { icon: Calendar, color: '#38bdf8', bg: 'rgba(56,189,248,0.12)' },
  lab: { icon: FlaskConical, color: '#f472b6', bg: 'rgba(244,114,182,0.12)' },
  pharmacy: { icon: Pill, color: '#fb923c', bg: 'rgba(251,146,60,0.12)' },
  message: { icon: MessageSquare, color: '#34d399', bg: 'rgba(52,211,153,0.12)' },
  prescription: { icon: FileText, color: '#a78bfa', bg: 'rgba(167,139,250,0.12)' },
  system: { icon: Bell, color: '#fbbf24', bg: 'rgba(251,191,36,0.12)' },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    ...NOTIFICATIONS,
    { id: 'n6', type: 'system', message: 'Your account security review is due', time: '2 days ago', read: true },
    { id: 'n7', type: 'appointment', message: 'Dr. Patel accepted your appointment request for Mar 10', time: '2 days ago', read: true },
    { id: 'n8', type: 'pharmacy', message: 'Order #ORD-003 has been delivered successfully', time: '3 days ago', read: true },
  ]);
  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter !== 'all') return n.type === filter;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const remove = (id) => setNotifications(prev => prev.filter(n => n.id !== id));

  return (
    <div className="fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1>Notifications</h1>
          <p>{unreadCount} unread notification{unreadCount !== 1 && 's'}</p>
        </div>
        {unreadCount > 0 && (
          <button className="btn btn-secondary" onClick={markAllRead}>
            <CheckCheck size={14} /> Mark All Read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="tabs mb-4">
        {['all', 'unread', 'appointment', 'pharmacy', 'lab', 'message', 'prescription'].map(f => (
          <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All' : f === 'unread' ? `Unread (${unreadCount})` : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: 48 }}>
            <Bell size={36} style={{ color: 'var(--text-muted)', margin: '0 auto 12px' }} />
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>No notifications</div>
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>You're all caught up!</p>
          </div>
        )}

        {filtered.map(n => {
          const cfg = TYPE_CONFIG[n.type] || TYPE_CONFIG.system;
          const Icon = cfg.icon;
          return (
            <div key={n.id} className="card" style={{
              padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 14,
              borderLeft: !n.read ? '3px solid var(--accent-teal)' : '3px solid transparent',
              background: !n.read ? 'rgba(20,184,166,0.03)' : undefined,
              cursor: 'pointer',
            }}
              onClick={() => markRead(n.id)}>
              <div style={{
                width: 38, height: 38, borderRadius: 10, background: cfg.bg, color: cfg.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: n.read ? 400 : 600, color: n.read ? 'var(--text-secondary)' : 'var(--text-primary)' }}>
                  {n.message}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{n.time}</div>
              </div>
              <div className="flex items-center gap-2">
                {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-teal)' }} />}
                <button className="btn btn-sm btn-secondary" onClick={e => { e.stopPropagation(); remove(n.id); }}
                  style={{ padding: 6, color: 'var(--text-muted)' }}>
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
