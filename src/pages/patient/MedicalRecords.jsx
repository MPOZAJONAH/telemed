import { FileText, Activity } from 'lucide-react';
import { MEDICAL_RECORDS } from '../../data/mockData';

export default function MedicalRecords() {
  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Medical Records</h1>
        <p>Your complete health history — EHR powered by HIPAA-compliant storage</p>
      </div>

      {/* Vitals Summary */}
      <div className="grid-4 mb-4">
        {[
          { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', color: '#38bdf8' },
          { label: 'Heart Rate', value: '72', unit: 'bpm', color: '#f472b6' },
          { label: 'Temperature', value: '99.1', unit: '°F', color: '#fb923c' },
          { label: 'Weight', value: '68', unit: 'kg', color: '#34d399' },
        ].map(v => (
          <div key={v.label} className="stat-card">
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>{v.label}</div>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 24, fontWeight: 700, color: v.color }}>{v.value}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Records List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {MEDICAL_RECORDS.map(record => (
          <div key={record.id} className="card">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-3">
                <div style={{
                  width: 42, height: 42, borderRadius: 10,
                  background: 'rgba(129,140,248,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <FileText size={20} style={{ color: '#818cf8' }} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{record.diagnosis}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{record.doctor} · {record.date}</div>
                </div>
              </div>
              <button className="btn btn-secondary btn-sm">View Full Record</button>
            </div>

            <div style={{
              padding: '12px 14px', borderRadius: 8,
              background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
              fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6,
            }}>
              {record.notes}
            </div>

            <div className="grid-4 mt-3">
              {Object.entries(record.vitals).map(([key, val]) => (
                <div key={key} style={{
                  padding: '8px 12px', borderRadius: 6,
                  background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)',
                }}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {key === 'bp' ? 'Blood Pressure' : key === 'hr' ? 'Heart Rate' : key === 'temp' ? 'Temperature' : 'Weight'}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginTop: 2 }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
