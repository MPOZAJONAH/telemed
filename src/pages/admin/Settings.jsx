import { useState } from 'react';
import { Save, Globe, Bell, Shield, Database, Palette, CreditCard } from 'lucide-react';

export default function Settings() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Platform Settings</h1>
          <p>Global configuration for the telemedicine platform</p>
        </div>
        <button className="btn btn-primary" onClick={handleSave}>
          <Save size={14} /> {saved ? 'Saved ✓' : 'Save Changes'}
        </button>
      </div>

      <div className="grid-2">
        {/* General */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={16} style={{ color: '#38bdf8' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>General</h3>
          </div>
          <div className="form-group">
            <label className="form-label">Platform Name</label>
            <input className="form-input" defaultValue="MediConnect Telemedicine" />
          </div>
          <div className="form-group">
            <label className="form-label">Support Email</label>
            <input className="form-input" defaultValue="support@mediconnect.health" />
          </div>
          <div className="form-group">
            <label className="form-label">Default Language</label>
            <select className="form-input"><option>English</option><option>Spanish</option><option>French</option></select>
          </div>
          <div className="form-group">
            <label className="form-label">Timezone</label>
            <select className="form-input"><option>UTC-5 (EST)</option><option>UTC-6 (CST)</option><option>UTC-8 (PST)</option><option>UTC+0 (GMT)</option></select>
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Bell size={16} style={{ color: '#fb923c' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Notifications</h3>
          </div>
          {[
            { label: 'Email notifications for new appointments', checked: true },
            { label: 'SMS reminders (30 min before)', checked: true },
            { label: 'Push notifications for prescription updates', checked: true },
            { label: 'Weekly admin digest email', checked: false },
            { label: 'Real-time alert for critical audit events', checked: true },
          ].map((opt, i) => (
            <div key={i} className="flex items-center gap-3 mb-2" style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <input type="checkbox" defaultChecked={opt.checked} style={{ accentColor: 'var(--accent)' }} />
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{opt.label}</span>
            </div>
          ))}
        </div>

        {/* Security & Compliance */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Shield size={16} style={{ color: '#34d399' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Security & HIPAA Compliance</h3>
          </div>
          <div className="form-group">
            <label className="form-label">Session Timeout (minutes)</label>
            <input className="form-input" type="number" defaultValue={30} />
          </div>
          <div className="form-group">
            <label className="form-label">Password Policy</label>
            <select className="form-input">
              <option>Strong (12+ chars, upper, lower, number, symbol)</option>
              <option>Medium (8+ chars, mixed case + number)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Two-Factor Authentication</label>
            <select className="form-input"><option>Required for all roles</option><option>Required for admin/doctor only</option><option>Optional</option></select>
          </div>
          <div className="flex items-center gap-3 mt-2" style={{ padding: '8px 0' }}>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Enable end-to-end encryption for video calls</span>
          </div>
          <div className="flex items-center gap-3" style={{ padding: '8px 0' }}>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Auto-purge audit logs after 7 years (HIPAA retention)</span>
          </div>
        </div>

        {/* Payment & Billing */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard size={16} style={{ color: '#a78bfa' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Payment & Billing</h3>
          </div>
          <div className="form-group">
            <label className="form-label">Payment Gateway</label>
            <select className="form-input"><option>Stripe</option><option>PayPal</option><option>Square</option></select>
          </div>
          <div className="form-group">
            <label className="form-label">Default Currency</label>
            <select className="form-input"><option>USD ($)</option><option>EUR (€)</option><option>GBP (£)</option></select>
          </div>
          <div className="form-group">
            <label className="form-label">Tax Rate (%)</label>
            <input className="form-input" type="number" defaultValue={8.25} step={0.01} />
          </div>
          <div className="flex items-center gap-3 mt-2" style={{ padding: '8px 0' }}>
            <input type="checkbox" defaultChecked style={{ accentColor: 'var(--accent)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Enable insurance claim integration</span>
          </div>
        </div>

        {/* Database & Storage */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div className="flex items-center gap-2 mb-3">
            <Database size={16} style={{ color: '#38bdf8' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Infrastructure Status</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { label: 'Database', value: 'PostgreSQL 16', status: 'Healthy' },
              { label: 'Storage Used', value: '42.8 GB / 100 GB', status: '43%' },
              { label: 'API Uptime', value: '99.97%', status: '30d avg' },
              { label: 'WebSocket Conns', value: '1,247 active', status: 'Nominal' },
            ].map(item => (
              <div key={item.label} style={{ padding: 12, background: 'var(--bg-secondary)', borderRadius: 8 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{item.label}</div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{item.value}</div>
                <div style={{ fontSize: 11, color: '#34d399', marginTop: 2 }}>{item.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
