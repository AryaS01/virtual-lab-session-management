import React from 'react';
import { useLocation, Link } from 'react-router-dom';

export default function FailurePage() {
  const location = useLocation();
  const { reason, sessionId, currentStatus } = location.state || {};

  return (
    <div className="page">
      <div className="result-page">
        <div className="result-icon">❌</div>
        <h1 className="result-title failure">Update Failed</h1>
        <p className="result-message">
          {reason || 'The update could not be completed. Please check your session status and try again.'}
        </p>

        <div className="result-detail-box">
          <div className="card-section-label">Failure Details</div>

          {sessionId && (
            <div className="detail-item" style={{ marginBottom: 12 }}>
              <div className="detail-item-label">Session ID</div>
              <div className="detail-item-value accent">{sessionId}</div>
            </div>
          )}

          {currentStatus && (
            <div className="detail-item" style={{ marginBottom: 12 }}>
              <div className="detail-item-label">Current Status</div>
              <div className="detail-item-value">
                <span className={`badge badge-${currentStatus}`}>{currentStatus}</span>
              </div>
            </div>
          )}

          <div style={{
            background: 'var(--error-dim)',
            border: '1px solid rgba(255,77,109,0.2)',
            borderRadius: 'var(--radius)',
            padding: 16,
            fontFamily: 'var(--mono)',
            fontSize: 12,
            color: 'var(--text-secondary)',
            marginTop: 8
          }}>
            <strong style={{ color: 'var(--error)' }}>Business Rule Violated:</strong>
            <br /><br />
            Updates are only allowed when the session status is{' '}
            <code style={{ color: 'var(--accent)' }}>"scheduled"</code>.
            Sessions with status <code style={{ color: 'var(--error)' }}>"completed"</code> or{' '}
            <code style={{ color: 'var(--error)' }}>"cancelled"</code> are locked and cannot be modified.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-outline">← Home</Link>
          <Link to="/search" className="btn btn-danger">Try Again</Link>
        </div>
      </div>
    </div>
  );
}
