import { MapPin, Truck, Clock, Phone } from 'lucide-react';

export default function LiveTracking() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Live Order Tracking</h1>
        <p>Real-time courier tracking — powered by Google Maps / Mapbox SDK</p>
      </div>

      <div className="grid-2">
        {/* Map */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="map-container" style={{ height: 420, borderRadius: 12 }}>
            <div className="map-grid" />
            <div className="map-route" />
            <div className="map-pin start" />
            <div className="map-pin courier" />
            <div className="map-pin end" />

            {/* Map labels */}
            <div style={{ position: 'absolute', top: '55%', left: '17%', fontSize: 10, color: '#34d399' }}>📦 Pharmacy</div>
            <div style={{ position: 'absolute', top: '55%', right: '17%', fontSize: 10, color: '#f87171' }}>🏠 Your Address</div>
            <div style={{ position: 'absolute', top: '36%', left: '52%', fontSize: 10, color: '#14b8a6', fontWeight: 600 }}>🛵 Courier</div>

            {/* ETA overlay */}
            <div style={{
              position: 'absolute', top: 16, left: 16,
              background: 'rgba(10,15,26,0.9)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '10px 14px',
            }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>ESTIMATED ARRIVAL</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#14b8a6' }}>12 min</div>
            </div>
          </div>
        </div>

        {/* Order Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 14 }}>Order #ORD2</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { stage: 'Order Confirmed', time: '10:20 AM', done: true, icon: '✓' },
                { stage: 'Processing', time: '10:35 AM', done: true, icon: '✓' },
                { stage: 'Packed', time: '11:15 AM', done: true, icon: '✓' },
                { stage: 'Dispatched', time: '11:42 AM', done: true, icon: '✓' },
                { stage: 'In Transit', time: 'Now', done: true, icon: '🛵', active: true },
                { stage: 'Delivered', time: 'ETA 12:05 PM', done: false, icon: '📦' },
              ].map((step, i, arr) => (
                <div key={step.stage} className="flex" style={{ gap: 12 }}>
                  <div className="flex flex-col items-center">
                    <div style={{
                      width: 28, height: 28, borderRadius: '50%',
                      background: step.done ? (step.active ? 'rgba(20,184,166,0.2)' : 'rgba(52,211,153,0.15)') : 'var(--bg-primary)',
                      border: `2px solid ${step.done ? (step.active ? '#14b8a6' : '#34d399') : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: step.active ? 14 : 10,
                      color: step.done ? '#34d399' : 'var(--text-muted)',
                    }}>{step.icon}</div>
                    {i < arr.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 16, background: step.done ? '#14b8a633' : 'var(--border)' }} />}
                  </div>
                  <div style={{ paddingBottom: 4 }}>
                    <div style={{ fontSize: 13, fontWeight: step.active ? 600 : 400, color: step.active ? '#14b8a6' : 'var(--text-primary)' }}>{step.stage}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{step.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 10 }}>Courier Details</div>
            <div className="flex items-center gap-3">
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(20,184,166,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🛵</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>Ahmed K.</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>ID: CUR-4421 · Rating: ⭐ 4.8</div>
              </div>
              <button className="btn btn-secondary btn-sm"><Phone size={14} /> Call</button>
            </div>
          </div>

          <div className="card">
            <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Truck size={14} /> GPS updates via WebSocket every 30s · Courier API integrated
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
