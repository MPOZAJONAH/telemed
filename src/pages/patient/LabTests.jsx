import { useState } from 'react';
import { Search, Calendar, Clock, MapPin, ShoppingCart } from 'lucide-react';
import { LAB_TESTS_CATALOG } from '../../data/mockData';

export default function LabTests() {
  const [search, setSearch] = useState('');
  const [showBooking, setShowBooking] = useState(null);

  const filtered = LAB_TESTS_CATALOG.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Lab Test Catalog</h1>
        <p>Browse tests, book home sample pickup — results delivered to your account</p>
      </div>

      <div className="search-box mb-4" style={{ maxWidth: 500 }}>
        <Search size={16} />
        <input placeholder="Search tests by name or category..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%' }} />
      </div>

      <div className="grid-3">
        {filtered.map(test => (
          <div key={test.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-center mb-3">
              <span className="badge badge-pink">{test.category}</span>
              <span className="flex items-center gap-1 text-xs text-muted"><Clock size={12} /> {test.turnaround}</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 6 }}>{test.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16, flex: 1 }}>{test.description}</div>
            <div className="flex justify-between items-center">
              <span style={{ fontSize: 20, fontWeight: 700, color: '#f472b6' }}>${test.price.toFixed(2)}</span>
              <button className="btn btn-sm" style={{ background: 'rgba(244,114,182,0.12)', color: '#f472b6', borderColor: 'rgba(244,114,182,0.3)' }} onClick={() => setShowBooking(test)}>
                <Calendar size={14} /> Book Home Pickup
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <div className="modal-overlay" onClick={() => setShowBooking(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Book Home Sample Pickup</div>
              <button onClick={() => setShowBooking(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
            </div>
            <div style={{ padding: '12px 14px', borderRadius: 8, background: 'rgba(244,114,182,0.06)', border: '1px solid rgba(244,114,182,0.15)', marginBottom: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>🧪 {showBooking.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>${showBooking.price.toFixed(2)} · Results in {showBooking.turnaround}</div>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Pickup Date</label>
                <input className="form-input" type="date" defaultValue="2026-03-07" />
              </div>
              <div className="form-group">
                <label className="form-label">Pickup Time Slot</label>
                <select className="form-select">
                  <option>08:00 AM – 09:00 AM</option>
                  <option>09:00 AM – 10:00 AM</option>
                  <option>10:00 AM – 11:00 AM</option>
                  <option>11:00 AM – 12:00 PM</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Pickup Address</label>
              <textarea className="form-textarea" placeholder="Full address for home sample collection..." defaultValue="123 Elm Street, Apt 4B, Downtown" />
            </div>
            <div className="form-group">
              <label className="form-label">Special Instructions</label>
              <input className="form-input" placeholder="e.g., Fasting test, ring doorbell..." />
            </div>
            <button className="btn btn-lg w-full" style={{ justifyContent: 'center', background: 'rgba(244,114,182,0.15)', color: '#f472b6', borderColor: 'rgba(244,114,182,0.3)' }} onClick={() => setShowBooking(null)}>
              Confirm Pickup & Pay ${showBooking.price.toFixed(2)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
