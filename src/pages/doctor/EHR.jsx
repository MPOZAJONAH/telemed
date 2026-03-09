import { useState } from 'react';
import { Search, FileText, Activity } from 'lucide-react';
import { MEDICAL_RECORDS } from '../../data/mockData';

const PATIENTS = [
  { id: 'p1', name: 'Sarah Johnson', age: 32, gender: 'Female', lastVisit: '2026-03-05', conditions: ['URI', 'Migraine'] },
  { id: 'p2', name: 'Robert Garcia', age: 45, gender: 'Male', lastVisit: '2026-03-03', conditions: ['Type 2 Diabetes'] },
  { id: 'p3', name: 'Lisa Wang', age: 28, gender: 'Female', lastVisit: '2026-02-28', conditions: ['Annual Physical'] },
  { id: 'p4', name: 'James Lee', age: 55, gender: 'Male', lastVisit: '2026-03-06', conditions: ['Hyperlipidemia', 'Hypertension'] },
  { id: 'p5', name: 'Maria Santos', age: 38, gender: 'Female', lastVisit: '2026-03-04', conditions: ['Migraine'] },
];

export default function EHR() {
  const [selectedPatient, setSelectedPatient] = useState(PATIENTS[0]);
  const [search, setSearch] = useState('');

  const filteredPatients = PATIENTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Electronic Health Records</h1>
        <p>Full patient history, notes, vitals — HIPAA-compliant EHR system</p>
      </div>

      <div className="card" style={{ padding: 0, display: 'flex', minHeight: 520, overflow: 'hidden' }}>
        {/* Patient List */}
        <div style={{ width: 280, borderRight: '1px solid var(--border)' }}>
          <div style={{ padding: 12, borderBottom: '1px solid var(--border)' }}>
            <div className="search-box">
              <Search size={14} />
              <input placeholder="Search patients..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', fontSize: 12 }} />
            </div>
          </div>
          <div style={{ overflow: 'auto', maxHeight: 460 }}>
            {filteredPatients.map(p => (
              <div key={p.id} onClick={() => setSelectedPatient(p)} style={{
                padding: '12px 14px', cursor: 'pointer',
                borderBottom: '1px solid var(--border)',
                background: selectedPatient.id === p.id ? 'rgba(20,184,166,0.06)' : 'transparent',
                borderLeft: selectedPatient.id === p.id ? '2px solid var(--accent-teal)' : '2px solid transparent',
              }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.age}y · {p.gender} · Last: {p.lastVisit}</div>
                <div className="flex gap-2 mt-2" style={{ flexWrap: 'wrap' }}>
                  {p.conditions.map(c => <span key={c} className="badge badge-teal" style={{ fontSize: 9, padding: '1px 6px' }}>{c}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Patient Detail */}
        <div style={{ flex: 1, padding: 20, overflow: 'auto' }}>
          <div className="flex justify-between items-center mb-4">
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{selectedPatient.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedPatient.age} years · {selectedPatient.gender} · ID: {selectedPatient.id.toUpperCase()}</div>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-sm" style={{ background: 'rgba(251,146,60,0.12)', color: '#fb923c', borderColor: 'rgba(251,146,60,0.3)' }}>💊 Prescribe</button>
              <button className="btn btn-sm btn-secondary"><FileText size={12} /> Add Note</button>
            </div>
          </div>

          {/* Vitals */}
          <div className="grid-4 mb-4">
            {[
              { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', color: '#38bdf8' },
              { label: 'Heart Rate', value: '72', unit: 'bpm', color: '#f472b6' },
              { label: 'Temperature', value: '99.1', unit: '°F', color: '#fb923c' },
              { label: 'Weight', value: '68', unit: 'kg', color: '#34d399' },
            ].map(v => (
              <div key={v.label} style={{ padding: '10px 12px', borderRadius: 8, background: `${v.color}08`, border: `1px solid ${v.color}22` }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{v.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: v.color }}>{v.value} <span style={{ fontSize: 11, fontWeight: 400 }}>{v.unit}</span></div>
              </div>
            ))}
          </div>

          {/* History */}
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Medical History</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MEDICAL_RECORDS.map(rec => (
              <div key={rec.id} style={{ padding: '12px 14px', borderRadius: 8, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
                <div className="flex justify-between items-center">
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{rec.diagnosis}</div>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{rec.date}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{rec.notes}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>By: {rec.doctor}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
