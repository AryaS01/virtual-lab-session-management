import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EXPERIMENT_SLOTS = [
  'Slot-A (9:00 AM - 11:00 AM)',
  'Slot-B (11:00 AM - 1:00 PM)',
  'Slot-C (2:00 PM - 4:00 PM)',
  'Slot-D (4:00 PM - 6:00 PM)'
];

const LAB_MODULES = [
  'Physics - Mechanics',
  'Physics - Optics',
  'Chemistry - Organic',
  'Chemistry - Inorganic',
  'Biology - Cell Study',
  'Biology - Genetics',
  'Computer Science - Networking',
  'Computer Science - OS Simulation'
];

function DetailItem({ label, value, accent }) {
  return (
    <div className="detail-item">
      <div className="detail-item-label">{label}</div>
      <div className={`detail-item-value ${accent ? 'accent' : ''}`}>{value}</div>
    </div>
  );
}

export default function RecordDetailPage() {
  const { sessionId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const session = location.state?.session;

  const [experimentSlot, setExperimentSlot] = useState(session?.experimentSlot || '');
  const [labModule, setLabModule] = useState(session?.labModule || '');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  if (!session) {
    return (
      <div className="page">
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="alert alert-error">
            No session data found. Please <a href="/search" style={{ color: 'var(--error)' }}>search again</a>.
          </div>
        </div>
      </div>
    );
  }

  const isScheduled = session.status === 'scheduled';
  const formattedDate = new Date(session.sessionDate).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'long', year: 'numeric'
  });

  // Client-side validation for update
  function validateUpdate() {
    const errs = [];
    if (!experimentSlot) errs.push('Experiment slot is required.');
    if (!labModule) errs.push('Lab module is required.');
    return errs;
  }

  async function handleUpdate(e) {
    e.preventDefault();

    const clientErrs = validateUpdate();
    if (clientErrs.length > 0) {
      setErrors(clientErrs);
      return;
    }

    setLoading(true);
    setErrors([]);

    try {
      const response = await axios.put(`/api/sessions/update/${sessionId}`, {
        studentId: session.studentId,
        experimentSlot,
        labModule
      }, { withCredentials: true });

      if (response.data.success) {
        navigate('/success', {
          state: {
            updatedSession: response.data.data,
            changes: { experimentSlot, labModule }
          }
        });
      }
    } catch (err) {
      if (err.response) {
        const { status, data } = err.response;
        if (status === 403 || status === 404) {
          navigate('/failure', {
            state: {
              reason: data.message,
              sessionId: session.sessionId,
              currentStatus: data.currentStatus
            }
          });
        } else if (status === 400) {
          setErrors(data.errors || [data.message]);
        } else {
          setErrors(['Server error. Please try again.']);
        }
      } else {
        setErrors(['Network error. Is the backend running?']);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="page-header">
          <div className="page-tag">Step 2 of 2 — Record Found</div>
          <h1 className="page-title">Session <span>Details</span></h1>
          <p className="page-subtitle">Review your session information. Only permitted fields can be modified.</p>
        </div>

        {/* Session Status Banner */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: isScheduled ? 'rgba(0,212,255,0.05)' : 'rgba(255,77,109,0.05)',
          border: `1px solid ${isScheduled ? 'rgba(0,212,255,0.2)' : 'rgba(255,77,109,0.2)'}`,
          borderRadius: 'var(--radius)',
          padding: '14px 20px',
          marginBottom: 28
        }}>
          <div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Session Status</div>
            <span className={`badge badge-${session.status}`}>{session.status}</span>
          </div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: isScheduled ? 'var(--accent)' : 'var(--error)', textAlign: 'right' }}>
            {isScheduled
              ? '✓ Updates are permitted'
              : '✗ Updates are NOT permitted for this status'}
          </div>
        </div>

        {/* Non-editable fields */}
        <div className="card" style={{ marginBottom: 24 }}>
          <div className="card-section-label">Non-editable record info</div>
          <div className="detail-grid">
            <DetailItem label="Session ID" value={session.sessionId} accent />
            <DetailItem label="Student ID" value={session.studentId} accent />
            <DetailItem label="Student Name" value={session.studentName} />
            <DetailItem label="Course" value={session.courseName} />
            <DetailItem label="Department" value={session.department} />
            <DetailItem label="Instructor" value={session.instructor} />
            <DetailItem label="Lab Room" value={session.labRoom} />
            <DetailItem label="Session Date" value={formattedDate} />
          </div>
        </div>

        {/* Editable fields */}
        <div className="card">
          <div className="card-section-label">
            {isScheduled ? '✏ Editable fields' : '🔒 Editable fields (locked — not scheduled)'}
          </div>

          {!isScheduled && (
            <div className="alert alert-error" style={{ marginBottom: 20 }}>
              ⚠ This session has status <strong>"{session.status}"</strong>. The system only allows edits when status is <strong>"scheduled"</strong>. Updates are blocked.
            </div>
          )}

          {errors.length > 0 && (
            <div className="alert alert-error">
              <strong>⚠ Validation Error</strong>
              <ul>{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
            </div>
          )}

          <form onSubmit={handleUpdate} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="experimentSlot">
                Experiment Slot <span className="required">*</span>
              </label>
              <select
                id="experimentSlot"
                className="form-select"
                value={experimentSlot}
                onChange={e => { setExperimentSlot(e.target.value); setErrors([]); }}
                disabled={!isScheduled}
                style={{ cursor: isScheduled ? 'pointer' : 'not-allowed', opacity: isScheduled ? 1 : 0.5 }}
              >
                <option value="">-- Select a slot --</option>
                {EXPERIMENT_SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="labModule">
                Lab Module <span className="required">*</span>
              </label>
              <select
                id="labModule"
                className="form-select"
                value={labModule}
                onChange={e => { setLabModule(e.target.value); setErrors([]); }}
                disabled={!isScheduled}
                style={{ cursor: isScheduled ? 'pointer' : 'not-allowed', opacity: isScheduled ? 1 : 0.5 }}
              >
                <option value="">-- Select a module --</option>
                {LAB_MODULES.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div className="divider" />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button type="button" className="btn btn-outline" onClick={() => navigate('/search')}>
                ← New Search
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={!isScheduled || loading}
                title={!isScheduled ? 'Updates not allowed — session is not scheduled' : ''}
              >
                {loading ? <><div className="spinner" /> Updating...</> : '✓ Update Session'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
