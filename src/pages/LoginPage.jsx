import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const ROLES = [
  { key: 'patient', icon: '🏥', name: 'Patient', desc: 'Book appointments, order meds, view results' },
  { key: 'doctor', icon: '👨‍⚕️', name: 'Doctor', desc: 'Consultations, EHR, prescribe medications' },
  { key: 'pharmacist', icon: '💊', name: 'Pharmacist', desc: 'Manage orders, inventory, dispatch' },
  { key: 'lab_tech', icon: '🔬', name: 'Lab Tech', desc: 'Sample pickup, tracking, upload results' },
  { key: 'admin', icon: '⚙️', name: 'Admin', desc: 'Analytics, audit logs, user management' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState('patient');

  const handleLogin = (e) => {
    e.preventDefault();
    login(selectedRole);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: 'linear-gradient(135deg, #14b8a6, #6366f1)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, marginBottom: 16,
          }}>⚕</div>
          <h1>TeleMed SaaS</h1>
          <p className="subtitle">Full-Stack Telemedicine · Pharmacy · Lab Platform</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Select your role to continue</label>
            <div className="role-grid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
              {ROLES.map(role => (
                <button
                  type="button"
                  key={role.key}
                  className={`role-btn ${selectedRole === role.key ? 'selected' : ''}`}
                  onClick={() => setSelectedRole(role.key)}
                >
                  <div className="role-icon">{role.icon}</div>
                  <div className="role-name">{role.name}</div>
                  <div className="role-desc">{role.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" defaultValue="demo@telemed.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" defaultValue="••••••••" />
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-full" style={{ justifyContent: 'center', marginTop: 8 }}>
            Sign In as {ROLES.find(r => r.key === selectedRole)?.name}
          </button>

          <div style={{ marginTop: 20, textAlign: 'center' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>
              {['HIPAA-Ready', 'Clerk Auth', 'MFA', 'RBAC', 'AES-256'].map(tag => (
                <span key={tag} className="badge badge-teal">{tag}</span>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
