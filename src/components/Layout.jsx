import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home, Calendar, FileText, MessageSquare, ShoppingCart, FlaskConical,
  MapPin, Bell, Settings, Users, BarChart3, ClipboardList, Package,
  Truck, Upload, Stethoscope, Pill, Shield, LogOut, Search, ChevronDown,
  Sparkles, User, DollarSign
} from 'lucide-react';

const NAV_CONFIG = {
  patient: {
    label: 'Patient Portal',
    sections: [
      { label: 'Main', items: [
        { to: '/dashboard', icon: Home, label: 'Dashboard' },
        { to: '/appointments', icon: Calendar, label: 'Appointments' },
        { to: '/records', icon: FileText, label: 'Medical Records' },
        { to: '/messages', icon: MessageSquare, label: 'Messages' },
      ]},
      { label: 'Pharmacy', items: [
        { to: '/pharmacy', icon: Pill, label: 'Drug Catalog' },
        { to: '/orders', icon: ShoppingCart, label: 'My Orders' },
        { to: '/tracking', icon: MapPin, label: 'Live Tracking' },
      ]},
      { label: 'Lab', items: [
        { to: '/lab-tests', icon: FlaskConical, label: 'Lab Tests' },
        { to: '/lab-results', icon: ClipboardList, label: 'My Results' },
      ]},
      { label: 'AI', items: [
        { to: '/symptom-checker', icon: Sparkles, label: 'Symptom Checker' },
      ]},
    ],
  },
  doctor: {
    label: 'Doctor Dashboard',
    sections: [
      { label: 'Main', items: [
        { to: '/dashboard', icon: Home, label: 'Dashboard' },
        { to: '/appointments', icon: Calendar, label: 'Appointments' },
        { to: '/consultations', icon: Stethoscope, label: 'Video Consult' },
        { to: '/messages', icon: MessageSquare, label: 'Messages' },
      ]},
      { label: 'Clinical', items: [
        { to: '/ehr', icon: FileText, label: 'EHR / Records' },
        { to: '/prescriptions', icon: ClipboardList, label: 'Prescriptions' },
        { to: '/drug-inventory', icon: Pill, label: 'Drug Inventory' },
      ]},
      { label: 'Finance', items: [
        { to: '/earnings', icon: DollarSign, label: 'My Earnings' },
      ]},
    ],
  },
  pharmacist: {
    label: 'Pharmacist Console',
    sections: [
      { label: 'Main', items: [
        { to: '/dashboard', icon: Home, label: 'Dashboard' },
        { to: '/orders', icon: ShoppingCart, label: 'Orders' },
        { to: '/inventory', icon: Package, label: 'Inventory' },
      ]},
      { label: 'Operations', items: [
        { to: '/prescriptions', icon: ClipboardList, label: 'Prescriptions' },
        { to: '/dispatch', icon: Truck, label: 'Dispatch' },
      ]},
    ],
  },
  lab_tech: {
    label: 'Lab Technician',
    sections: [
      { label: 'Main', items: [
        { to: '/dashboard', icon: Home, label: 'Dashboard' },
        { to: '/pickups', icon: Truck, label: 'Pickup Queue' },
        { to: '/samples', icon: FlaskConical, label: 'Sample Tracking' },
        { to: '/upload-results', icon: Upload, label: 'Upload Results' },
      ]},
    ],
  },
  admin: {
    label: 'Admin Console',
    sections: [
      { label: 'Main', items: [
        { to: '/dashboard', icon: Home, label: 'Dashboard' },
        { to: '/analytics', icon: BarChart3, label: 'Analytics' },
        { to: '/users', icon: Users, label: 'User Management' },
      ]},
      { label: 'Finance', items: [
        { to: '/doctor-payments', icon: DollarSign, label: 'Doctor Payments' },
      ]},
      { label: 'System', items: [
        { to: '/audit-logs', icon: Shield, label: 'Audit Logs' },
        { to: '/settings', icon: Settings, label: 'Settings' },
      ]},
    ],
  },
};

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const navConfig = NAV_CONFIG[user.role];

  const unreadCount = 3;

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">⚕</div>
          <div className="sidebar-logo-text">
            <h2>TeleMed</h2>
            <span>{navConfig.label}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navConfig.sections.map(section => (
            <div className="sidebar-section" key={section.label}>
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="sidebar-avatar" style={{ background: 'rgba(20,184,166,0.15)', color: '#14b8a6' }}>
            {user.avatar}
          </div>
          <div className="sidebar-user-info">
            <div className="name">{user.name}</div>
            <div className="role">{user.role.replace('_', ' ')}</div>
          </div>
          <button onClick={logout} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 4 }} title="Sign out">
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <header className="topbar">
          <div className="search-box">
            <Search size={16} />
            <input placeholder="Search patients, drugs, orders..." />
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/notifications')} style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: location.pathname === '/notifications' ? 'var(--accent-teal)' : 'var(--text-secondary)', padding: 6 }} title="Notifications">
              <Bell size={20} />
              {unreadCount > 0 && <span className="notif-dot" />}
            </button>
            <div onClick={() => navigate('/profile')} className="flex items-center gap-2" style={{ padding: '4px 10px', borderRadius: 8, border: `1px solid ${location.pathname === '/profile' ? 'var(--accent-teal)' : 'var(--border)'}`, cursor: 'pointer' }}>
              <span style={{ fontSize: 18 }}>{user.avatar}</span>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{user.name.split(' ')[0]}</span>
              <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
          </div>
        </header>

        <main className="page-content fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
