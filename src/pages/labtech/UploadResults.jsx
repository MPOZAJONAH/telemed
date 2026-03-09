import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertTriangle, Save } from 'lucide-react';
import { LAB_ORDERS, LAB_TESTS_CATALOG } from '../../data/mockData';

export default function UploadResults() {
  const processing = LAB_ORDERS.filter(o => o.status === 'processing');
  const [selected, setSelected] = useState(processing[0]?.id || null);
  const [results, setResults] = useState({});
  const [notes, setNotes] = useState('');
  const [fileUploaded, setFileUploaded] = useState(false);

  const order = LAB_ORDERS.find(o => o.id === selected);
  const testInfo = order ? LAB_TESTS_CATALOG.find(t => t.name === order.test) : null;

  // Mock parameters depending on test name
  const parameters = order ? [
    { name: `${order.test} — Primary Value`, unit: testInfo?.unit || 'units', refMin: 70, refMax: 120 },
    { name: 'Quality Index', unit: '%', refMin: 90, refMax: 100 },
  ] : [];

  const handleParamChange = (name, val) => {
    setResults(prev => ({ ...prev, [name]: val }));
  };

  const isAbnormal = (name) => {
    const v = parseFloat(results[name]);
    if (isNaN(v)) return false;
    const p = parameters.find(p => p.name === name);
    return p && (v < p.refMin || v > p.refMax);
  };

  return (
    <div className="fade-in">
      <div className="page-header">
        <h1>Upload Results</h1>
        <p>Enter structured data & attach PDF reports for processed samples</p>
      </div>

      <div className="grid-3">
        {/* Left — order selector */}
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Processing Queue</h3>
          {processing.length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No samples currently processing.</p>
          )}
          {processing.map(o => (
            <div
              key={o.id}
              onClick={() => { setSelected(o.id); setResults({}); setNotes(''); setFileUploaded(false); }}
              style={{
                padding: '10px 12px', borderRadius: 8, marginBottom: 6, cursor: 'pointer',
                border: selected === o.id ? '1px solid var(--accent)' : '1px solid var(--border)',
                background: selected === o.id ? 'rgba(56,189,248,0.08)' : 'transparent',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600 }}>{o.test}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{o.patientName} — {o.date}</div>
            </div>
          ))}
        </div>

        {/* Right — result entry form */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {order ? (
            <>
              {/* Structured data entry */}
              <div className="card">
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>
                  Structured Results — {order.test}
                </h3>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Parameter</th>
                      <th>Value</th>
                      <th>Unit</th>
                      <th>Reference</th>
                      <th>Flag</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parameters.map(p => (
                      <tr key={p.name}>
                        <td>{p.name}</td>
                        <td>
                          <input
                            type="number"
                            className="form-input"
                            style={{ width: 100, padding: '4px 8px', fontSize: 13 }}
                            placeholder="0"
                            value={results[p.name] || ''}
                            onChange={e => handleParamChange(p.name, e.target.value)}
                          />
                        </td>
                        <td style={{ color: 'var(--text-muted)' }}>{p.unit}</td>
                        <td style={{ color: 'var(--text-muted)' }}>{p.refMin} – {p.refMax}</td>
                        <td>
                          {results[p.name] && (
                            isAbnormal(p.name)
                              ? <span className="badge badge-danger flex items-center gap-1"><AlertTriangle size={10} /> Abnormal</span>
                              : <span className="badge badge-success flex items-center gap-1"><CheckCircle size={10} /> Normal</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* PDF Upload */}
              <div className="card">
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Attach Lab Report (PDF)</h3>
                <div
                  onClick={() => setFileUploaded(true)}
                  style={{
                    border: '2px dashed var(--border)', borderRadius: 12, padding: '32px 20px',
                    textAlign: 'center', cursor: 'pointer',
                    background: fileUploaded ? 'rgba(52,211,153,0.06)' : 'transparent',
                    transition: 'background .2s',
                  }}
                >
                  {fileUploaded ? (
                    <>
                      <CheckCircle size={28} style={{ color: '#34d399', margin: '0 auto 8px' }} />
                      <div style={{ fontSize: 14, fontWeight: 600, color: '#34d399' }}>Report Uploaded</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>lab_report_{order.id}.pdf — 1.2 MB</div>
                    </>
                  ) : (
                    <>
                      <Upload size={28} style={{ color: 'var(--text-muted)', margin: '0 auto 8px' }} />
                      <div style={{ fontSize: 14, fontWeight: 600 }}>Click to upload PDF</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>or drag and drop • max 10 MB</div>
                    </>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div className="card">
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Lab Technician Notes</h3>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Add interpretation notes, QC observations, or flags…"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3" style={{ justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary"><Save size={14} /> Save Draft</button>
                <button className="btn btn-primary"><CheckCircle size={14} /> Submit & Notify Patient</button>
              </div>
            </>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <FileText size={40} style={{ color: 'var(--text-muted)', margin: '0 auto 12px' }} />
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>No Sample Selected</div>
              <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Select a processing sample from the left panel to enter results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
