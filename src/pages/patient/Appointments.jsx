import { useState } from 'react';
import { Calendar, Clock, Video, MapPin, Plus, X } from 'lucide-react';
import { APPOINTMENTS } from '../../data/mockData';

export default function PatientAppointments() {
  const [showBooking, setShowBooking] = useState(false);
  const [tab, setTab] = useState('upcoming');

  const filtered = APPOINTMENTS.filter(a => {
    if (tab === 'upcoming') return a.status === 'upcoming' || a.status === 'in-progress';
    return a.status === 'completed';
  });

  return (
    <div className="fade-in">
      <div className="page-header flex justify-between items-center">
        <div>
          <h1>Appointments</h1>
          <p>Book and manage your consultations</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowBooking(true)}>
          <Plus size={16} /> Book Appointment
        </button>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'upcoming' ? 'active' : ''}`} onClick={() => setTab('upcoming')}>Upcoming</button>
        <button className={`tab-btn ${tab === 'completed' ? 'active' : ''}`} onClick={() => setTab('completed')}>Completed</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(apt => (
          <div key={apt.id} className="card" style={{ padding: 16 }}>
            <div className="flex items-center gap-4">
              <div style={{
                width: 52, height: 52, borderRadius: 12,
                background: apt.type === 'Video Consultation' ? 'rgba(20,184,166,0.1)' : 'rgba(56,189,248,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {apt.type === 'Video Consultation' ? <Video size={22} style={{ color: '#14b8a6' }} /> : <MapPin size={22} style={{ color: '#38bdf8' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{apt.doctorName}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{apt.reason}</div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-xs text-muted"><Calendar size={12} /> {apt.date}</span>
                  <span className="flex items-center gap-1 text-xs text-muted"><Clock size={12} /> {apt.time}</span>
                  <span className={`badge ${apt.type === 'Video Consultation' ? 'badge-teal' : 'badge-blue'}`}>{apt.type}</span>
                </div>
              </div>
              <div className="flex gap-2">
                {apt.status === 'upcoming' && apt.type === 'Video Consultation' && (
                  <button className="btn btn-primary btn-sm"><Video size={14} /> Join Call</button>
                )}
                {apt.status === 'upcoming' && (
                  <button className="btn btn-secondary btn-sm">Reschedule</button>
                )}
                {apt.status === 'completed' && (
                  <button className="btn btn-secondary btn-sm">View Summary</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <div className="modal-overlay" onClick={() => setShowBooking(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Book Appointment</div>
              <button onClick={() => setShowBooking(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>
            <div className="form-group">
              <label className="form-label">Doctor</label>
              <select className="form-select">
                <option>Dr. Michael Chen — General Medicine</option>
                <option>Dr. Priya Patel — Dermatology</option>
                <option>Dr. Alan Rivera — Cardiology</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Consultation Type</label>
              <select className="form-select">
                <option>Video Consultation (HIPAA-compliant)</option>
                <option>In-Person Visit</option>
              </select>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" defaultValue="2026-03-09" />
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <select className="form-select">
                  <option>09:00 AM</option><option>09:30 AM</option>
                  <option>10:00 AM</option><option>10:30 AM</option>
                  <option>11:00 AM</option><option>02:00 PM</option>
                  <option>02:30 PM</option><option>03:00 PM</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Reason for Visit</label>
              <textarea className="form-textarea" placeholder="Briefly describe your symptoms or reason..." />
            </div>
            <button className="btn btn-primary w-full" style={{ justifyContent: 'center' }} onClick={() => setShowBooking(false)}>
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
