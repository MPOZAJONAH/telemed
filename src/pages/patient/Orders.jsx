import { Package, MapPin, Clock } from 'lucide-react';
import { PHARMACY_ORDERS, ORDER_STATUS_FLOW } from '../../data/mockData';

const STATUS_COLORS = {
  pending: { bg: 'rgba(251,191,36,0.1)', color: '#fbbf24', border: 'rgba(251,191,36,0.25)' },
  processing: { bg: 'rgba(251,146,60,0.1)', color: '#fb923c', border: 'rgba(251,146,60,0.25)' },
  packed: { bg: 'rgba(167,139,250,0.1)', color: '#a78bfa', border: 'rgba(167,139,250,0.25)' },
  dispatched: { bg: 'rgba(56,189,248,0.1)', color: '#38bdf8', border: 'rgba(56,189,248,0.25)' },
  in_transit: { bg: 'rgba(20,184,166,0.1)', color: '#14b8a6', border: 'rgba(20,184,166,0.25)' },
  delivered: { bg: 'rgba(52,211,153,0.1)', color: '#34d399', border: 'rgba(52,211,153,0.25)' },
};

export default function PatientOrders() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>My Orders</h1>
        <p>Track your pharmacy orders in real-time</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {PHARMACY_ORDERS.map(order => {
          const statusIdx = ORDER_STATUS_FLOW.indexOf(order.status);
          const sc = STATUS_COLORS[order.status] || STATUS_COLORS.pending;

          return (
            <div key={order.id} className="card">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-3">
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: sc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Package size={20} style={{ color: sc.color }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>Order #{order.id.toUpperCase()}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.date} · {order.items.length} item(s)</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--accent-teal)' }}>${order.total.toFixed(2)}</span>
                  <span className="badge" style={{ background: sc.bg, color: sc.color, borderColor: sc.border }}>{order.status.replace('_', ' ')}</span>
                </div>
              </div>

              {/* Items */}
              <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', marginBottom: 14 }}>
                {order.items.map((item, i) => (
                  <div key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '4px 0' }}>💊 {item}</div>
                ))}
              </div>

              {/* Stage Tracker */}
              <div className="flex items-center" style={{ gap: 0 }}>
                {ORDER_STATUS_FLOW.map((stage, i) => {
                  const reached = i <= statusIdx;
                  const color = reached ? '#14b8a6' : 'var(--border)';
                  return (
                    <div key={stage} style={{ display: 'flex', alignItems: 'center', flex: i < ORDER_STATUS_FLOW.length - 1 ? 1 : 'none' }}>
                      <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                      }}>
                        <div style={{
                          width: 24, height: 24, borderRadius: '50%',
                          background: reached ? 'rgba(20,184,166,0.2)' : 'var(--bg-primary)',
                          border: `2px solid ${color}`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 10, color: color, fontWeight: 700,
                        }}>
                          {reached ? '✓' : i + 1}
                        </div>
                        <span style={{ fontSize: 9, color: reached ? '#14b8a6' : 'var(--text-muted)', textTransform: 'capitalize', whiteSpace: 'nowrap' }}>
                          {stage.replace('_', ' ')}
                        </span>
                      </div>
                      {i < ORDER_STATUS_FLOW.length - 1 && (
                        <div style={{ flex: 1, height: 2, background: i < statusIdx ? '#14b8a6' : 'var(--border)', margin: '0 4px', marginBottom: 18 }} />
                      )}
                    </div>
                  );
                })}
              </div>

              {order.trackingId && (
                <div className="flex items-center gap-2 mt-3" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  <MapPin size={14} /> Tracking: <span style={{ color: 'var(--accent-teal)', fontWeight: 500 }}>{order.trackingId}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
