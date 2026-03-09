import { Truck, FlaskConical, Upload, CheckCircle, Clock, MapPin } from 'lucide-react';
import { LAB_ORDERS } from '../../data/mockData';

export default function LabTechDashboard() {
  const pickups = LAB_ORDERS.filter(o => o.status === 'pickup_scheduled');
  const inProcess = LAB_ORDERS.filter(o => ['sample_collected', 'in_transit', 'at_lab', 'processing'].includes(o.status));
  const completed = LAB_ORDERS.filter(o => ['results_ready', 'completed'].includes(o.status));

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Lab Technician Dashboard 🔬</h1>
        <p>Manage pickups, track samples, upload results</p>
      </div>

      <div className="grid-4 mb-4">
        {[
          { icon: Truck, label: 'Pending Pickups', value: pickups.length, color: '#fb923c' },
          { icon: FlaskConical, label: 'In Processing', value: inProcess.length, color: '#f472b6' },
          { icon: CheckCircle, label: 'Results Ready', value: LAB_ORDERS.filter(o => o.status === 'results_ready').length, color: '#34d399' },
          { icon: Upload, label: 'Completed Today', value: completed.length, color: '#a78bfa' },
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

      {/* Today's Schedule */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">All Lab Orders</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {LAB_ORDERS.map(order => {
            const statusColor = {
              pickup_scheduled: '#fb923c',
              sample_collected: '#38bdf8',
              processing: '#f472b6',
              results_ready: '#34d399',
              completed: '#a78bfa',
            }[order.status] || '#64748b';

            return (
              <div key={order.id} style={{
                padding: '14px 16px', borderRadius: 10,
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
              }}>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: `${statusColor}18`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 18,
                    }}>🧪</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{order.patientName}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.test}</div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs text-muted"><MapPin size={11} /> {order.address}</span>
                        <span className="flex items-center gap-1 text-xs text-muted"><Clock size={11} /> {order.pickupSlot}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="badge" style={{ background: `${statusColor}18`, color: statusColor, borderColor: `${statusColor}40` }}>
                      {order.status.replace(/_/g, ' ')}
                    </span>
                    {order.status === 'pickup_scheduled' && (
                      <button className="btn btn-primary btn-sm"><Truck size={14} /> Start Pickup</button>
                    )}
                    {order.status === 'results_ready' && (
                      <button className="btn btn-sm badge-green" style={{ background: 'rgba(52,211,153,0.12)', color: '#34d399', borderColor: 'rgba(52,211,153,0.3)' }}>
                        <CheckCircle size={14} /> Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
