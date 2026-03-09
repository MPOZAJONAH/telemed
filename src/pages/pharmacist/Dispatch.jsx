import { useState } from 'react';
import { Truck, Package, MapPin, Clock, CheckCircle } from 'lucide-react';
import { PHARMACY_ORDERS } from '../../data/mockData';

export default function Dispatch() {
  const [orders, setOrders] = useState(PHARMACY_ORDERS);
  const dispatchable = orders.filter(o => o.status === 'packed' || o.status === 'dispatched');

  const markDispatched = (id) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: 'dispatched', trackingId: `TRK-${Math.floor(Math.random() * 9000) + 1000}` } : o));
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Dispatch & Fulfillment</h1>
        <p>Packaging, courier handoff, and tracking — 3PL courier API integrated</p>
      </div>

      <div className="grid-3 mb-4">
        {[
          { label: 'Ready to Dispatch', value: orders.filter(o => o.status === 'packed').length, color: '#a78bfa', icon: Package },
          { label: 'In Transit', value: orders.filter(o => o.status === 'dispatched').length, color: '#38bdf8', icon: Truck },
          { label: 'Delivered Today', value: orders.filter(o => o.status === 'delivered').length, color: '#34d399', icon: CheckCircle },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}18` }}>
              <s.icon size={20} style={{ color: s.color }} />
            </div>
            <div className="stat-value" style={{ fontSize: 22 }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {orders.filter(o => o.status !== 'pending' && o.status !== 'processing' && o.status !== 'delivered').map(order => (
          <div key={order.id} className="card" style={{ padding: 16 }}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: order.status === 'packed' ? 'rgba(167,139,250,0.12)' : 'rgba(56,189,248,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {order.status === 'packed' ? <Package size={20} style={{ color: '#a78bfa' }} /> : <Truck size={20} style={{ color: '#38bdf8' }} />}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>#{order.id.toUpperCase()} — {order.patientName}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.items.join(' · ')}</div>
                  {order.trackingId && (
                    <div className="flex items-center gap-1 mt-1" style={{ fontSize: 11, color: '#38bdf8' }}>
                      <MapPin size={11} /> Tracking: {order.trackingId}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--accent-teal)' }}>${order.total.toFixed(2)}</span>
                {order.status === 'packed' && (
                  <button className="btn btn-primary btn-sm" onClick={() => markDispatched(order.id)}>
                    <Truck size={14} /> Hand to Courier
                  </button>
                )}
                {order.status === 'dispatched' && (
                  <span className="badge badge-blue">🛵 In Transit</span>
                )}
              </div>
            </div>
          </div>
        ))}
        {dispatchable.length === 0 && (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
            <Package size={40} style={{ opacity: 0.2, marginBottom: 12 }} />
            <div>No orders ready for dispatch</div>
          </div>
        )}
      </div>
    </div>
  );
}
