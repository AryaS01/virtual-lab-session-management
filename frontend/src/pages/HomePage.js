import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      <div className="hero">
        <div className="hero-eyebrow">// Virtual Lab Session Management System</div>
        <h1 className="hero-title">
          Manage Your<br />
          <span className="highlight">Lab Sessions</span>
        </h1>
        <p className="hero-desc">
          Search, validate, and update your virtual laboratory session records.
          Real-time verification with smart business rules ensures data integrity.
        </p>
        <Link to="/search" className="btn btn-primary" style={{ fontSize: 14 }}>
          ⟶ &nbsp; Search a Session
        </Link>

        <div className="hero-cards">
          <div className="hero-card">
            <div className="hero-card-icon">🔍</div>
            <div className="hero-card-title">Validate &amp; Search</div>
            <div className="hero-card-desc">Enter your Session ID and Student ID to look up your lab record instantly.</div>
          </div>
          <div className="hero-card">
            <div className="hero-card-icon">🛡️</div>
            <div className="hero-card-title">Smart Business Rules</div>
            <div className="hero-card-desc">Updates are only permitted when session status is <code style={{color:'var(--accent)'}}>scheduled</code>. Completed or cancelled sessions are locked.</div>
          </div>
          <div className="hero-card">
            <div className="hero-card-icon">✏️</div>
            <div className="hero-card-title">Controlled Updates</div>
            <div className="hero-card-desc">Modify only permitted fields — experiment slot and lab module — with full server-side validation.</div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 60 }}>
        <div className="card">
          <div className="card-section-label">Sample test records</div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--mono)', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Session ID', 'Student ID', 'Student', 'Module', 'Status'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: 10 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { sid: 'SESS-AB1234', stuid: 'STU-10001', name: 'Arjun Rajan', module: 'CS - Networking', status: 'scheduled' },
                  { sid: 'SESS-CD5678', stuid: 'STU-10002', name: 'Meenakshi Suresh', module: 'Physics - Optics', status: 'scheduled' },
                  { sid: 'SESS-EF9012', stuid: 'STU-10003', name: 'Vikram Chandran', module: 'Biology - Genetics', status: 'completed' },
                  { sid: 'SESS-GH3456', stuid: 'STU-10004', name: 'Divya Menon', module: 'Chemistry - Organic', status: 'cancelled' },
                  { sid: 'SESS-IJ7890', stuid: 'STU-10005', name: 'Karthik Balaji', module: 'CS - OS Simulation', status: 'scheduled' },
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px', color: 'var(--accent)' }}>{row.sid}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{row.stuid}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--text-primary)' }}>{row.name}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{row.module}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span className={`badge badge-${row.status}`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 16, fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
            ⚡ Only <span style={{ color: 'var(--accent)' }}>scheduled</span> sessions allow field edits. Try all three statuses to see business rules in action.
          </p>
        </div>
      </div>
    </div>
  );
}
