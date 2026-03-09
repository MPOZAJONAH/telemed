import { useState } from 'react';
import { Search, Clock, Package, CheckCircle, AlertTriangle, Pill, ChevronRight, Filter } from 'lucide-react';
import { PHARMACY_ORDERS, PRESCRIPTIONS } from '../../data/mockData';

const STATUS_CONFIG = {
  pending: { color: '#fb923c', label: 'Pending', bg: 'rgba(251,146,60,0.12)' },
  processing: { color: '#38bdf8', label: 'Processing', bg: 'rgba(56,189,248,0.12)' },
  packed: { color: '#a78bfa', label: 'Packed', bg: 'rgba(167,139,250,0.12)' },
  dispatched: { color: '#fbbf24', label: 'Dispatched', bg: 'rgba(251,191,36,0.12)' },
  delivered: { color: '#34d399', label: 'Delivered', bg: 'rgba(52,211,153,0.12)' },
  cancelled: { color: '#f87171', label: 'Cancelled', bg: 'rgba(248,113,113,0.12)' },
};

export default function OrdersQueue() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const allOrders = PHARMACY_ORDERS;
  const filtered = allOrders.filter(o => {
    const matchFilter = filter === 'all' || o.status === filter;
    const matchSearch = o.patientName.toLowerCase().includes(search.toLowerCase()) || o.id.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  // Count by status
  const counts = {};
  allOrders.forEach(o => { counts[o.status] = (counts[o.status] || 0) + 1; });

  const nextAction = (status) => {
    const flow = { pending: 'Start Processing', processing: 'Mark as Packed', packed: 'Hand to Courier' };
    return flow[status] || null;
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <div>
          <h1>Order Queue</h1>
          <p>Incoming prescription & OTC orders — process, pack, dispatch</p>
        </div>
      </div>

      {/* Status Summary */}
      <div className="stats-grid mb-4">
        {Object.entries(STATUS_CONFIG).slice(0, 4).map(([key, cfg]) => (
          <div key={key} className="stat-card">
            <div className="stat-icon" style={{ background: cfg.bg, color: cfg.color }}>
              {key === 'pending' ? <Clock size={18} /> : key === 'processing' ? <Pill size={18} /> :
                key === 'packed' ? <Package size={18} /> : <CheckCircle size={18} />}
            </div>
            <div>
              <div className="stat-label">{cfg.label}</div>
              <div className="stat-value">{counts[key] || 0}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card mb-4">
        <div className="flex gap-3 items-center flex-wrap">
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-input" placeholder="Search by patient or order ID…" value={search}
              onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 36 }} />
          </div>
          <div className="tabs" style={{ margin: 0, borderBottom: 'none' }}>
            {['all', 'pending', 'processing', 'packed', 'dispatched', 'delivered'].map(s => (
              <button key={s} className={`tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
                {s === 'all' ? 'All' : STATUS_CONFIG[s]?.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedOrder ? '1fr 380px' : '1fr', gap: 16 }}>
        {/* Orders List */}
        <div className="card" style={{ padding: 0, overflow: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Patient</th>
                <th>Items</th>
                <th>Total</th>
                <th>Rx</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => {
                const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                return (
                  <tr key={order.id} style={{ cursor: 'pointer', background: selectedOrder?.id === order.id ? 'rgba(20,184,166,0.04)' : undefined }}
                    onClick={() => setSelectedOrder(order)}>
                    <td style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: 12 }}>{order.id}</td>
                    <td style={{ fontWeight: 500 }}>{order.patientName}</td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {order.items.map((item, i) => (
                          <span key={i} style={{ fontSize: 11, padding: '2px 6px', background: 'var(--bg-primary)', borderRadius: 4, color: 'var(--text-muted)' }}>
                            {item.name} ×{item.qty}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ fontWeight: 600, color: 'var(--accent-green)' }}>${order.total.toFixed(2)}</td>
                    <td>
                      {order.rxRequired
                        ? <span className="badge badge-purple" style={{ fontSize: 10 }}>Rx ✓</span>
                        : <span className="badge badge-blue" style={{ fontSize: 10 }}>OTC</span>}
                    </td>
                    <td>
                      <span className="badge" style={{ background: cfg.bg, color: cfg.color, borderColor: `${cfg.color}44` }}>
                        {cfg.label}
                      </span>
                    </td>
                    <td>
                      {nextAction(order.status) && (
                        <button className="btn btn-sm btn-primary" onClick={e => { e.stopPropagation(); }}>
                          {nextAction(order.status)} <ChevronRight size={12} />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Order Detail Panel */}
        {selectedOrder && (
          <div className="card" style={{ position: 'sticky', top: 80 }}>
            <div className="flex justify-between items-center mb-3">
              <h3 style={{ fontSize: 15, fontWeight: 700 }}>Order Details</h3>
              <button className="btn btn-sm btn-secondary" onClick={() => setSelectedOrder(null)}>✕</button>
            </div>

            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>ORDER ID</div>
            <div style={{ fontSize: 14, fontWeight: 600, fontFamily: 'monospace', marginBottom: 12 }}>{selectedOrder.id}</div>

            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>PATIENT</div>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 12 }}>{selectedOrder.patientName}</div>

            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>ITEMS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
              {selectedOrder.items.map((item, i) => (
                <div key={i} className="flex justify-between" style={{ padding: '8px 10px', background: 'var(--bg-primary)', borderRadius: 8, fontSize: 13 }}>
                  <span>{item.name}</span>
                  <span style={{ color: 'var(--text-muted)' }}>×{item.qty} — ${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between mb-3" style={{ padding: '10px 0', borderTop: '1px solid var(--border)', fontSize: 14 }}>
              <span style={{ fontWeight: 600 }}>Total</span>
              <span style={{ fontWeight: 700, color: 'var(--accent-green)' }}>${selectedOrder.total.toFixed(2)}</span>
            </div>

            {selectedOrder.rxRequired && (
              <div className="flex items-center gap-2 mb-3" style={{ padding: 10, background: 'rgba(167,139,250,0.08)', borderRadius: 8, border: '1px solid rgba(167,139,250,0.2)' }}>
                <AlertTriangle size={14} style={{ color: '#a78bfa' }} />
                <span style={{ fontSize: 12, color: '#a78bfa' }}>Prescription verified — Dr. validated</span>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {nextAction(selectedOrder.status) && (
                <button className="btn btn-primary w-full">{nextAction(selectedOrder.status)}</button>
              )}
              <button className="btn btn-secondary w-full">Print Label</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
