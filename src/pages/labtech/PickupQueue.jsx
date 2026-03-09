import { MapPin, Clock, Phone, Navigation, CheckCircle } from 'lucide-react';
import { LAB_ORDERS } from '../../data/mockData';

export default function PickupQueue() {
  const pickups = LAB_ORDERS.filter(o => o.status === 'pickup_scheduled' || o.status === 'sample_collected');

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Pickup Queue</h1>
        <p>Home sample collection assignments — address & slot details</p>
      </div>

      <div className="grid-2">
        {/* Map view */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="map-container" style={{ height: 380 }}>
            <div className="map-grid" />
            {/* Pickup markers */}
            <div style={{ position: 'absolute', top: '30%', left: '25%', width: 20, height: 20, borderRadius: '50%', background: 'rgba(251,146,60,0.3)', border: '2px solid #fb923c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>1</div>
            <div style={{ position: 'absolute', top: '55%', left: '60%', width: 20, height: 20, borderRadius: '50%', background: 'rgba(56,189,248,0.3)', border: '2px solid #38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>2</div>
            <div style={{ position: 'absolute', top: '25%', left: '20%', fontSize: 10, color: '#fb923c', marginTop: 24 }}>Sarah J. — 8:00 AM</div>
            <div style={{ position: 'absolute', top: '60%', left: '55%', fontSize: 10, color: '#38bdf8', marginTop: 24 }}>Robert G. — 9:00 AM</div>
            <div style={{ position: 'absolute', top: 16, left: 16, padding: '8px 12px', background: 'rgba(10,15,26,0.9)', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>TODAY'S PICKUPS</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#fb923c' }}>{pickups.length} stops</div>
            </div>
          </div>
        </div>

        {/* Pickup List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {pickups.map((order, i) => (
            <div key={order.id} className="card">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-3">
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: order.status === 'pickup_scheduled' ? 'rgba(251,146,60,0.15)' : 'rgba(56,189,248,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 700,
                    color: order.status === 'pickup_scheduled' ? '#fb923c' : '#38bdf8',
                  }}>{i + 1}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{order.patientName}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.test}</div>
                  </div>
                </div>
                <span className={`badge ${order.status === 'pickup_scheduled' ? 'badge-orange' : 'badge-blue'}`}>
                  {order.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
                <div className="flex items-center gap-2" style={{ fontSize: 12 }}>
                  <MapPin size={13} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{order.address}</span>
                </div>
                <div className="flex items-center gap-2" style={{ fontSize: 12 }}>
                  <Clock size={13} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{order.pickupSlot}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="btn btn-sm btn-secondary"><Navigation size={12} /> Navigate</button>
                <button className="btn btn-sm btn-secondary"><Phone size={12} /> Call Patient</button>
                {order.status === 'pickup_scheduled' && (
                  <button className="btn btn-sm btn-primary"><CheckCircle size={12} /> Mark Collected</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
