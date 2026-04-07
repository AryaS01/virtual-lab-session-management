import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { updatedSession, changes } = location.state || {};

  return (
    <div className="page">
      <div className="result-page">
        <div className="result-icon">✅</div>
        <h1 className="result-title success">Update Successful!</h1>
        <p className="result-message">
          Your virtual lab session has been updated successfully. The changes are now saved in the database.
        </p>

        {updatedSession && (
          <div className="result-detail-box">
            <div className="card-section-label">Updated Record Summary</div>
            <div className="detail-grid" style={{ gridTemplateColumns: '1fr' }}>
              <div className="detail-item">
                <div className="detail-item-label">Session ID</div>
                <div className="detail-item-value accent">{updatedSession.sessionId}</div>
              </div>
              <div className="detail-item">
                <div className="detail-item-label">Student</div>
                <div className="detail-item-value">{updatedSession.studentName} ({updatedSession.studentId})</div>
              </div>
              <div className="detail-item">
                <div className="detail-item-label">✏ New Experiment Slot</div>
                <div className="detail-item-value" style={{ color: 'var(--success)' }}>{updatedSession.experimentSlot}</div>
              </div>
              <div className="detail-item">
                <div className="detail-item-label">✏ New Lab Module</div>
                <div className="detail-item-value" style={{ color: 'var(--success)' }}>{updatedSession.labModule}</div>
              </div>
              <div className="detail-item">
                <div className="detail-item-label">Updated At</div>
                <div className="detail-item-value" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  {new Date(updatedSession.updatedAt).toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-outline">← Home</Link>
          <Link to="/search" className="btn btn-primary">Search Another Session</Link>
        </div>
      </div>
    </div>
  );
}
