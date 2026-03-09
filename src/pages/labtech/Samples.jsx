import { useState } from 'react';
import { FlaskConical, Search, Clock, AlertTriangle, CheckCircle, Package, Thermometer } from 'lucide-react';
import { LAB_ORDERS, LAB_STATUS_FLOW } from '../../data/mockData';

export default function Samples() {
  const [filter, setFilter] = useState('all');
  const statuses = ['all', 'sample_collected', 'processing', 'results_ready'];
  const samples = LAB_ORDERS.filter(o => filter === 'all' || o.status === filter);

  const statusColor = (s) => {
    const map = { pickup_scheduled: '#fb923c', sample_collected: '#38bdf8', processing: '#a78bfa', results_ready: '#34d399' };
    return map[s] || '#64748b';
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Sample Tracking</h1>
        <p>Full lifecycle view — from collection to results</p>
      </div>

      {/* Status Filter */}
      <div className="tabs mb-4">
        {statuses.map(s => (
          <button key={s} className={`tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
            {s === 'all' ? 'All Samples' : s.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Samples Grid */}
      <div className="grid-2">
        {samples.map(order => {
          const statusIdx = LAB_STATUS_FLOW.indexOf(order.status);
          const pct = Math.round(((statusIdx + 1) / LAB_STATUS_FLOW.length) * 100);

          return (
            <div key={order.id} className="card">
              {/* Header */}
              <div className="flex justify-between items-center mb-3">
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{order.test}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.patientName} — ID: {order.id}</div>
                </div>
                <span className="badge" style={{
                  background: `${statusColor(order.status)}22`,
                  color: statusColor(order.status),
                  border: `1px solid ${statusColor(order.status)}44`
                }}>
                  {order.status.replace(/_/g, ' ')}
                </span>
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="flex justify-between items-center mb-1" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  <span>Pipeline Progress</span>
                  <span>{pct}%</span>
                </div>
                <div style={{ height: 6, background: 'var(--bg-tertiary)', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: statusColor(order.status), borderRadius: 3, transition: 'width .4s' }} />
                </div>
              </div>

              {/* Stage steps */}
              <div className="flex gap-1 mb-3">
                {LAB_STATUS_FLOW.map((step, i) => (
                  <div key={step} style={{
                    flex: 1, height: 4, borderRadius: 2,
                    background: i <= statusIdx ? statusColor(order.status) : 'var(--bg-tertiary)',
                  }} title={step.replace(/_/g, ' ')} />
                ))}
              </div>

              {/* Details */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px', fontSize: 12, marginBottom: 12 }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Ordered:</span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{order.date}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Due:</span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{order.resultDate || 'Pending'}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Home pickup:</span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{order.homePickup ? 'Yes' : 'Walk-in'}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Temperature:</span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>2-8 °C ✓</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {order.status === 'sample_collected' && (
                  <button className="btn btn-sm btn-primary"><FlaskConical size={12} /> Start Processing</button>
                )}
                {order.status === 'processing' && (
                  <button className="btn btn-sm btn-primary"><CheckCircle size={12} /> Upload Results</button>
                )}
                {order.status === 'results_ready' && (
                  <button className="btn btn-sm btn-secondary"><Package size={12} /> View Report</button>
                )}
                <button className="btn btn-sm btn-secondary"><Thermometer size={12} /> Temp Log</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
