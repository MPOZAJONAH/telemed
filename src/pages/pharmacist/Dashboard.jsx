import { ShoppingCart, Package, AlertTriangle, TrendingUp, Clock, Truck } from 'lucide-react';
import { PHARMACY_ORDERS, INVENTORY_ALERTS, DRUG_CATALOG } from '../../data/mockData';

export default function PharmacistDashboard() {
  const pending = PHARMACY_ORDERS.filter(o => o.status === 'pending' || o.status === 'processing');
  const packed = PHARMACY_ORDERS.filter(o => o.status === 'packed');

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Pharmacist Console 💊</h1>
        <p>Manage orders, inventory, and dispatch</p>
      </div>

      <div className="grid-4 mb-4">
        {[
          { icon: ShoppingCart, label: 'Pending Orders', value: pending.length, color: '#fb923c' },
          { icon: Package, label: 'Ready to Dispatch', value: packed.length, color: '#a78bfa' },
          { icon: AlertTriangle, label: 'Low Stock Items', value: INVENTORY_ALERTS.length, color: '#fbbf24' },
          { icon: TrendingUp, label: 'Today\'s Revenue', value: '$1,240', color: '#34d399' },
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
        {/* Pending Orders */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Orders Queue</div>
            <span className="badge badge-orange">{pending.length} pending</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {PHARMACY_ORDERS.filter(o => o.status !== 'delivered').map(order => (
              <div key={order.id} style={{
                padding: '12px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border)',
              }}>
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>#{order.id.toUpperCase()}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 8 }}>{order.patientName}</span>
                  </div>
                  <span className={`badge ${
                    order.status === 'pending' ? 'badge-yellow' :
                    order.status === 'processing' ? 'badge-orange' :
                    order.status === 'packed' ? 'badge-purple' : 'badge-blue'
                  }`}>{order.status}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{order.items.join(' · ')}</div>
                <div className="flex justify-between items-center mt-2">
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent-teal)' }}>${order.total.toFixed(2)}</span>
                  <div className="flex gap-2">
                    {order.status === 'pending' && <button className="btn btn-sm btn-primary">Process</button>}
                    {order.status === 'processing' && <button className="btn btn-sm" style={{ background: 'rgba(167,139,250,0.12)', color: '#a78bfa', borderColor: 'rgba(167,139,250,0.3)' }}>Mark Packed</button>}
                    {order.status === 'packed' && <button className="btn btn-sm" style={{ background: 'rgba(56,189,248,0.12)', color: '#38bdf8', borderColor: 'rgba(56,189,248,0.3)' }}><Truck size={12} /> Dispatch</button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">⚠️ Inventory Alerts</div>
              <button className="btn btn-sm btn-secondary">Reorder</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {INVENTORY_ALERTS.map(alert => (
                <div key={alert.drug} style={{
                  padding: '10px 14px', borderRadius: 8,
                  background: alert.status === 'low' ? 'rgba(248,113,113,0.06)' : 'rgba(251,191,36,0.06)',
                  border: `1px solid ${alert.status === 'low' ? 'rgba(248,113,113,0.15)' : 'rgba(251,191,36,0.15)'}`,
                }}>
                  <div className="flex justify-between items-center">
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{alert.drug}</span>
                    <span className={`badge ${alert.status === 'low' ? 'badge-red' : 'badge-yellow'}`}>
                      {alert.stock} / {alert.reorderLevel}
                    </span>
                  </div>
                  <div className="progress-bar mt-2">
                    <div className="progress-fill" style={{
                      width: `${(alert.stock / alert.reorderLevel) * 100}%`,
                      background: alert.status === 'low' ? '#f87171' : '#fbbf24',
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 10 }}>Quick Stats</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Total Products', value: DRUG_CATALOG.length, color: '#a78bfa' },
                { label: 'Rx Products', value: DRUG_CATALOG.filter(d => d.rxRequired).length, color: '#fb923c' },
                { label: 'OTC Products', value: DRUG_CATALOG.filter(d => !d.rxRequired).length, color: '#34d399' },
                { label: 'Prescriptions Today', value: 8, color: '#f472b6' },
              ].map(s => (
                <div key={s.label} className="flex justify-between items-center" style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
