import { useState } from 'react';
import { Save, Camera, Shield, Bell, Key, Mail, Phone, MapPin, Globe, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [twoFA, setTwoFA] = useState(true);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your account settings and preferences</p>
      </div>

      <div className="grid-3">
        {/* Profile Card */}
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{
            width: 80, height: 80, borderRadius: '50%', margin: '0 auto 12px',
            background: 'linear-gradient(135deg, rgba(20,184,166,0.2), rgba(99,102,241,0.2))',
            border: '3px solid var(--accent-teal)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36,
            position: 'relative',
          }}>
            {user?.avatar}
            <button style={{
              position: 'absolute', bottom: -2, right: -2, width: 26, height: 26,
              borderRadius: '50%', background: 'var(--accent-teal)', border: '2px solid var(--bg-card)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}>
              <Camera size={11} style={{ color: '#000' }} />
            </button>
          </div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{user?.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'capitalize', marginBottom: 12 }}>{user?.role?.replace('_', ' ')}</div>
          <div className="badge badge-teal">{user?.email}</div>

          <div style={{ marginTop: 20, padding: '16px 0', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent-blue)' }}>14</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Appointments</div>
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent-green)' }}>98%</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Completion</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 16, fontSize: 11, color: 'var(--text-muted)' }}>
            Member since January 2026
          </div>
        </div>

        {/* Personal Info */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <div className="flex justify-between items-center mb-4">
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Personal Information</h3>
            <button className="btn btn-primary btn-sm" onClick={handleSave}>
              <Save size={12} /> {saved ? 'Saved ✓' : 'Save Changes'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 20px' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" defaultValue={user?.name} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <input className="form-input" defaultValue={user?.email} style={{ paddingRight: 36 }} />
                <CheckCircle size={14} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: '#34d399' }} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input className="form-input" defaultValue="+1 (555) 123-4567" />
            </div>
            <div className="form-group">
              <label className="form-label">Date of Birth</label>
              <input className="form-input" type="date" defaultValue="1990-06-15" />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Address</label>
              <input className="form-input" defaultValue="123 Healthcare Ave, Medical District, NY 10001" />
            </div>
            <div className="form-group">
              <label className="form-label">Emergency Contact</label>
              <input className="form-input" defaultValue="Jane Johnson — (555) 987-6543" />
            </div>
            <div className="form-group">
              <label className="form-label">Blood Type</label>
              <select className="form-input">
                <option>O+</option><option>O-</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Shield size={16} style={{ color: '#34d399' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Security</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ padding: 12, background: 'var(--bg-primary)', borderRadius: 8 }}>
              <div className="flex justify-between items-center">
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Two-Factor Auth</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Extra security layer</div>
                </div>
                <button
                  onClick={() => setTwoFA(!twoFA)}
                  style={{
                    width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
                    background: twoFA ? 'var(--accent-teal)' : 'var(--border)',
                    position: 'relative', transition: 'background 0.2s',
                  }}
                >
                  <div style={{
                    width: 18, height: 18, borderRadius: '50%', background: '#fff',
                    position: 'absolute', top: 3, left: twoFA ? 23 : 3,
                    transition: 'left 0.2s',
                  }} />
                </button>
              </div>
            </div>

            <button className="btn btn-secondary w-full"><Key size={14} /> Change Password</button>
            <button className="btn btn-secondary w-full"><Mail size={14} /> Update Email</button>

            <div style={{ padding: 10, background: 'rgba(52,211,153,0.06)', borderRadius: 8, border: '1px solid rgba(52,211,153,0.15)', marginTop: 4 }}>
              <div className="flex items-center gap-2" style={{ fontSize: 11, color: '#34d399' }}>
                <Shield size={12} /> HIPAA-compliant account protection
              </div>
            </div>
          </div>
        </div>

        {/* Notification Prefs */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Bell size={16} style={{ color: '#fb923c' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Notifications</h3>
          </div>
          {[
            { label: 'Email notifications', checked: true },
            { label: 'SMS reminders', checked: true },
            { label: 'Push notifications', checked: true },
            { label: 'Marketing emails', checked: false },
            { label: 'Weekly health summary', checked: true },
          ].map((opt, i) => (
            <div key={i} className="flex items-center gap-3" style={{ padding: '8px 0', borderBottom: i < 4 ? '1px solid var(--border)' : 'none' }}>
              <input type="checkbox" defaultChecked={opt.checked} style={{ accentColor: 'var(--accent-teal)' }} />
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{opt.label}</span>
            </div>
          ))}
        </div>

        {/* Preferences */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={16} style={{ color: '#38bdf8' }} />
            <h3 style={{ fontSize: 14, fontWeight: 600 }}>Preferences</h3>
          </div>
          <div className="form-group">
            <label className="form-label">Language</label>
            <select className="form-input"><option>English</option><option>Spanish</option><option>French</option></select>
          </div>
          <div className="form-group">
            <label className="form-label">Timezone</label>
            <select className="form-input"><option>EST (UTC-5)</option><option>CST (UTC-6)</option><option>PST (UTC-8)</option></select>
          </div>
          <div className="form-group">
            <label className="form-label">Preferred Currency</label>
            <select className="form-input"><option>USD ($)</option><option>EUR (€)</option><option>GBP (£)</option></select>
          </div>
        </div>
      </div>
    </div>
  );
}
