import { Calendar, Clock, Video, Activity, Pill, FlaskConical, TrendingUp, Bell } from 'lucide-react';
import { APPOINTMENTS, PHARMACY_ORDERS, LAB_ORDERS, NOTIFICATIONS } from '../../data/mockData';

export default function PatientDashboard() {
  const upcomingApts = APPOINTMENTS.filter(a => a.status === 'upcoming').slice(0, 3);
  const recentOrders = PHARMACY_ORDERS.slice(0, 2);
  const unreadNotifs = NOTIFICATIONS.filter(n => !n.read);

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Welcome back, Sarah 👋</h1>
        <p>Here's your health overview for today</p>
      </div>

      {/* Stats */}
      <div className="grid-4 mb-4">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(56,189,248,0.12)' }}>
            <Calendar size={20} style={{ color: '#38bdf8' }} />
          </div>
          <div className="stat-value">2</div>
          <div className="stat-label">Upcoming Appointments</div>
          <div className="stat-glow" style={{ background: '#38bdf8' }} />
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(251,146,60,0.12)' }}>
            <Pill size={20} style={{ color: '#fb923c' }} />
          </div>
          <div className="stat-value">1</div>
          <div className="stat-label">Active Prescriptions</div>
          <div className="stat-glow" style={{ background: '#fb923c' }} />
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(244,114,182,0.12)' }}>
            <FlaskConical size={20} style={{ color: '#f472b6' }} />
          </div>
          <div className="stat-value">1</div>
          <div className="stat-label">Pending Lab Results</div>
          <div className="stat-glow" style={{ background: '#f472b6' }} />
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(20,184,166,0.12)' }}>
            <Activity size={20} style={{ color: '#14b8a6' }} />
          </div>
          <div className="stat-value">Good</div>
          <div className="stat-label">Health Score</div>
          <div className="stat-glow" style={{ background: '#14b8a6' }} />
        </div>
      </div>

      <div className="grid-2">
        {/* Upcoming Appointments */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Upcoming Appointments</div>
              <div className="card-subtitle">Your next consultations</div>
            </div>
            <button className="btn btn-sm btn-secondary">View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {upcomingApts.map(apt => (
              <div key={apt.id} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '12px 14px', borderRadius: 10,
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: apt.type === 'Video Consultation' ? 'rgba(20,184,166,0.12)' : 'rgba(56,189,248,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {apt.type === 'Video Consultation' ? <Video size={18} style={{ color: '#14b8a6' }} /> : <Calendar size={18} style={{ color: '#38bdf8' }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{apt.doctorName}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{apt.reason}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{apt.date}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{apt.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Notifications</div>
              <div className="card-subtitle">{unreadNotifs.length} unread</div>
            </div>
            <Bell size={18} style={{ color: 'var(--text-muted)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {NOTIFICATIONS.map(n => (
              <div key={n.id} style={{
                display: 'flex', alignItems: 'flex-start', gap: 10,
                padding: '10px 12px', borderRadius: 8,
                background: n.read ? 'transparent' : 'rgba(20,184,166,0.04)',
                border: `1px solid ${n.read ? 'transparent' : 'rgba(20,184,166,0.1)'}`,
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%', marginTop: 5, flexShrink: 0,
                  background: n.read ? 'var(--border)' : 'var(--accent-teal)',
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: n.read ? 'var(--text-secondary)' : 'var(--text-primary)' }}>{n.message}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card mt-4">
        <div className="card-header">
          <div>
            <div className="card-title">Recent Pharmacy Orders</div>
            <div className="card-subtitle">Your medication orders</div>
          </div>
          <button className="btn btn-sm btn-secondary">View All</button>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {PHARMACY_ORDERS.slice(0, 3).map(order => (
                <tr key={order.id}>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>#{order.id.toUpperCase()}</td>
                  <td>{order.items.join(', ')}</td>
                  <td>${order.total.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${
                      order.status === 'delivered' ? 'badge-green' :
                      order.status === 'dispatched' ? 'badge-blue' :
                      order.status === 'processing' ? 'badge-orange' :
                      order.status === 'packed' ? 'badge-purple' : 'badge-yellow'
                    }`}>{order.status}</span>
                  </td>
                  <td>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
