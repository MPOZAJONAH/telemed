import { FileText, Download, CheckCircle } from 'lucide-react';
import { LAB_ORDERS, LAB_STATUS_FLOW } from '../../data/mockData';

const STATUS_LABELS = {
  pickup_scheduled: 'Pickup Scheduled',
  sample_collected: 'Sample Collected',
  in_transit: 'In Transit to Lab',
  at_lab: 'At Lab',
  processing: 'Processing',
  results_ready: 'Results Ready',
  completed: 'Completed',
};

export default function LabResults() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>My Lab Results</h1>
        <p>Track samples and view results — integrated with your EHR</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {LAB_ORDERS.map(order => {
          const statusIdx = LAB_STATUS_FLOW.indexOf(order.status);
          const hasResults = order.results;
          return (
            <div key={order.id} className="card">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-3">
                  <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(244,114,182,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🧪</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{order.test}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Ordered: {order.date} · Pickup: {order.pickupSlot}</div>
                  </div>
                </div>
                <span className={`badge ${hasResults ? 'badge-green' : 'badge-pink'}`}>
                  {STATUS_LABELS[order.status]}
                </span>
              </div>

              {/* Progress */}
              <div style={{ marginBottom: 14 }}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: `${((statusIdx + 1) / LAB_STATUS_FLOW.length) * 100}%`,
                    background: 'linear-gradient(90deg, #f472b6, #a78bfa)',
                  }} />
                </div>
                <div className="flex justify-between mt-2">
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Pickup</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Processing</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Results</span>
                </div>
              </div>

              {/* Results */}
              {hasResults && (
                <div style={{ padding: '14px 16px', borderRadius: 10, background: 'rgba(52,211,153,0.06)', border: '1px solid rgba(52,211,153,0.15)' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle size={16} style={{ color: '#34d399' }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#34d399' }}>Results Available</span>
                  </div>
                  <div className="grid-2" style={{ gap: 10 }}>
                    {Object.entries(order.results).filter(([k]) => k !== 'interpretation').map(([key, val]) => (
                      <div key={key} style={{ padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                        <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{key.replace(/_/g, ' ')}</div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginTop: 2 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                  {order.results.interpretation && (
                    <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-secondary)', padding: '8px 12px', borderRadius: 6, background: 'rgba(255,255,255,0.02)' }}>
                      <strong>Interpretation:</strong> {order.results.interpretation}
                    </div>
                  )}
                  <button className="btn btn-sm btn-secondary mt-3"><Download size={14} /> Download PDF Report</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
