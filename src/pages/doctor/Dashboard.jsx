import { Calendar, Video, FileText, ClipboardList, Users, Clock, TrendingUp } from 'lucide-react';
import { APPOINTMENTS, PRESCRIPTIONS } from '../../data/mockData';

export default function DoctorDashboard() {
  const todayApts = APPOINTMENTS.filter(a => a.doctorId === 'd1' && a.status === 'upcoming');
  const inProgress = APPOINTMENTS.filter(a => a.status === 'in-progress');

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Good Morning, Dr. Chen 👋</h1>
        <p>You have {todayApts.length} appointments today</p>
      </div>

      <div className="grid-5 mb-4">
        {[
          { icon: Calendar, label: 'Today\'s Appointments', value: todayApts.length, color: '#38bdf8' },
          { icon: Video, label: 'Video Consults', value: todayApts.filter(a => a.type === 'Video Consultation').length, color: '#14b8a6' },
          { icon: Users, label: 'Total Patients', value: 186, color: '#a78bfa' },
          { icon: ClipboardList, label: 'Active Prescriptions', value: PRESCRIPTIONS.filter(r => r.status === 'active').length, color: '#fb923c' },
          { icon: TrendingUp, label: 'This Month Revenue', value: '$4,850', color: '#34d399' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}18` }}>
              <s.icon size={20} style={{ color: s.color }} />
            </div>
            <div className="stat-value" style={{ fontSize: 22 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-glow" style={{ background: s.color }} />
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Today's Schedule */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Today's Schedule</div>
              <div className="card-subtitle">Mar 6, 2026</div>
            </div>
            <button className="btn btn-sm btn-secondary">View Calendar</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {APPOINTMENTS.filter(a => a.doctorId === 'd1').slice(0, 5).map(apt => (
              <div key={apt.id} className="flex items-center gap-3" style={{
                padding: '10px 14px', borderRadius: 8,
                background: apt.status === 'in-progress' ? 'rgba(20,184,166,0.06)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${apt.status === 'in-progress' ? 'rgba(20,184,166,0.15)' : 'var(--border)'}`,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8,
                  background: apt.status === 'completed' ? 'rgba(52,211,153,0.1)' : apt.status === 'in-progress' ? 'rgba(20,184,166,0.1)' : 'rgba(56,189,248,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {apt.status === 'completed' ? '✓' : apt.type === 'Video Consultation' ? <Video size={16} style={{ color: '#14b8a6' }} /> : <Calendar size={16} style={{ color: '#38bdf8' }} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{apt.patientName}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{apt.reason}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{apt.time}</div>
                  <span className={`badge ${apt.status === 'completed' ? 'badge-green' : apt.status === 'in-progress' ? 'badge-teal' : 'badge-blue'}`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Prescriptions */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Prescriptions</div>
              <div className="card-subtitle">Issued by you</div>
            </div>
            <button className="btn btn-sm btn-secondary">View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {PRESCRIPTIONS.map(rx => (
              <div key={rx.id} style={{
                padding: '12px 14px', borderRadius: 8,
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
              }}>
                <div className="flex justify-between items-center">
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{rx.patientName}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{rx.drugs.map(d => d.name).join(', ')}</div>
                  </div>
                  <span className={`badge ${rx.status === 'active' ? 'badge-green' : 'badge-yellow'}`}>{rx.status}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>{rx.date} · {rx.notes}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
