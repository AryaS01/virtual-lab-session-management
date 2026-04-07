import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Client-side validation rules
function validateInputs(sessionId, studentId) {
  const errors = [];
  const sessionRegex = /^SESS-[A-Z0-9]{6}$/;
  const studentRegex = /^STU-[0-9]{5}$/;

  if (!sessionId.trim()) {
    errors.push('Session ID is required.');
  } else if (!sessionRegex.test(sessionId.trim().toUpperCase())) {
    errors.push('Session ID must follow format SESS-XXXXXX (e.g., SESS-AB1234).');
  }

  if (!studentId.trim()) {
    errors.push('Student ID is required.');
  } else if (!studentRegex.test(studentId.trim().toUpperCase())) {
    errors.push('Student ID must follow format STU-XXXXX (e.g., STU-10001).');
  }

  return errors;
}

export default function SearchPage() {
  const navigate = useNavigate();
  const [sessionId, setSessionId] = useState('');
  const [studentId, setStudentId] = useState('');
  const [clientErrors, setClientErrors] = useState([]);
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSessionIdChange(e) {
    const val = e.target.value.toUpperCase();
    setSessionId(val);
    setClientErrors([]);
    setServerError('');
  }

  function handleStudentIdChange(e) {
    const val = e.target.value.toUpperCase();
    setStudentId(val);
    setClientErrors([]);
    setServerError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Step 1: Client-side validation (JavaScript)
    const errors = validateInputs(sessionId, studentId);
    if (errors.length > 0) {
      setClientErrors(errors);
      return;
    }

    setLoading(true);
    setServerError('');

    try {
      // Step 2: Server-side search
      const response = await axios.post('/api/sessions/search', {
        sessionId: sessionId.trim().toUpperCase(),
        studentId: studentId.trim().toUpperCase()
      }, { withCredentials: true });

      if (response.data.success) {
        // Navigate to record detail page with session data
        navigate(`/record/${response.data.data.sessionId}`, {
          state: { session: response.data.data }
        });
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 404) {
          setServerError(err.response.data.message || 'Record not found.');
        } else if (err.response.status === 400) {
          const errs = err.response.data.errors || [err.response.data.message];
          setClientErrors(errs);
        } else {
          setServerError('Server error. Please try again.');
        }
      } else {
        setServerError('Network error. Is the backend running?');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 600 }}>
        <div className="page-header">
          <div className="page-tag">Step 1 of 2</div>
          <h1 className="page-title">Search <span>Session</span></h1>
          <p className="page-subtitle">Enter your Session ID and Student ID to retrieve and validate your lab record.</p>
        </div>

        {clientErrors.length > 0 && (
          <div className="alert alert-error">
            <strong>⚠ Validation Error</strong>
            <ul>
              {clientErrors.map((e, i) => <li key={i}>{e}</li>)}
            </ul>
          </div>
        )}

        {serverError && (
          <div className="alert alert-error">
            <strong>✗ &nbsp;{serverError}</strong>
          </div>
        )}

        <div className="card">
          <div className="card-section-label">Identification</div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="sessionId">
                Session ID <span className="required">*</span>
              </label>
              <input
                id="sessionId"
                className={`form-input ${clientErrors.some(e => e.toLowerCase().includes('session')) ? 'error' : ''}`}
                type="text"
                placeholder="e.g. SESS-AB1234"
                value={sessionId}
                onChange={handleSessionIdChange}
                maxLength={11}
                autoComplete="off"
                spellCheck={false}
              />
              <div className="form-hint">Format: SESS-XXXXXX (letters and numbers only)</div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="studentId">
                Student ID <span className="required">*</span>
              </label>
              <input
                id="studentId"
                className={`form-input ${clientErrors.some(e => e.toLowerCase().includes('student')) ? 'error' : ''}`}
                type="text"
                placeholder="e.g. STU-10001"
                value={studentId}
                onChange={handleStudentIdChange}
                maxLength={9}
                autoComplete="off"
                spellCheck={false}
              />
              <div className="form-hint">Format: STU-XXXXX (5 digits)</div>
            </div>

            <div className="divider" />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
              <button type="button" className="btn btn-outline" onClick={() => { setSessionId(''); setStudentId(''); setClientErrors([]); setServerError(''); }}>
                Clear
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? <><div className="spinner" /> Searching...</> : '⟶ Search Record'}
              </button>
            </div>
          </form>
        </div>

        <p style={{ marginTop: 20, fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--mono)', textAlign: 'center' }}>
          Both fields are validated client-side (JS) and server-side (Express + express-validator).
        </p>
      </div>
    </div>
  );
}
