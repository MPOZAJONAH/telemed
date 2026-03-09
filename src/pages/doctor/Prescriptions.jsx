import { useState } from 'react';
import { Plus, X, Send } from 'lucide-react';
import { PRESCRIPTIONS, DRUG_CATALOG } from '../../data/mockData';

export default function DoctorPrescriptions() {
  const [showNew, setShowNew] = useState(false);

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-4">
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h1>Prescriptions</h1>
          <p>Digital prescription engine — Doctor → Pharmacy direct pipeline</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNew(true)}><Plus size={16} /> New Prescription</button>
      </div>

      <div className="table-wrapper card" style={{ padding: 0 }}>
        <table>
          <thead>
            <tr>
              <th>Rx ID</th>
              <th>Patient</th>
              <th>Medications</th>
              <th>Date</th>
              <th>Status</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {PRESCRIPTIONS.map(rx => (
              <tr key={rx.id}>
                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>#{rx.id.toUpperCase()}</td>
                <td>{rx.patientName}</td>
                <td>
                  {rx.drugs.map((d, i) => (
                    <div key={i} style={{ fontSize: 12 }}>
                      <strong>{d.name}</strong> — {d.dosage} × {d.duration}
                    </div>
                  ))}
                </td>
                <td>{rx.date}</td>
                <td><span className={`badge ${rx.status === 'active' ? 'badge-green' : 'badge-yellow'}`}>{rx.status}</span></td>
                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{rx.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New Prescription Modal */}
      {showNew && (
        <div className="modal-overlay" onClick={() => setShowNew(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 580 }}>
            <div className="modal-header">
              <div className="modal-title">New Digital Prescription</div>
              <button onClick={() => setShowNew(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>
            <div className="form-group">
              <label className="form-label">Patient</label>
              <select className="form-select">
                <option>Sarah Johnson</option>
                <option>Robert Garcia</option>
                <option>James Lee</option>
                <option>Maria Santos</option>
              </select>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Medications</div>
            <div style={{ padding: '12px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', marginBottom: 14 }}>
              <div className="grid-2 mb-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Medication (from inventory)</label>
                  <select className="form-select">
                    {DRUG_CATALOG.filter(d => d.rxRequired).map(d => (
                      <option key={d.id}>{d.name} — Stock: {d.stock}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Duration</label>
                  <select className="form-select">
                    <option>7 days</option><option>10 days</option>
                    <option>14 days</option><option>30 days</option>
                    <option>As needed</option>
                  </select>
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Dosage Instructions</label>
                <input className="form-input" placeholder="e.g., 1 tablet 3x daily with food" />
              </div>
            </div>
            <button className="btn btn-sm btn-secondary mb-4"><Plus size={12} /> Add Another Medication</button>
            <div className="form-group">
              <label className="form-label">Notes for Pharmacist</label>
              <textarea className="form-textarea" placeholder="Special instructions, substitution rules..." />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setShowNew(false)}>
                <Send size={14} /> Send to Pharmacy
              </button>
            </div>
            <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
              Prescription will be routed directly to the linked pharmacy via the Prescription Engine
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
