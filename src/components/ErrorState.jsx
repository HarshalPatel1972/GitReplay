// components/ErrorState.jsx
import { useState } from 'react';
import TokenModal from './TokenModal';
import './ErrorState.css';

export default function ErrorState({ error }) {
  const [showTokenModal, setShowTokenModal] = useState(false);

  const needsToken = error && error.toLowerCase().includes('token');

  return (
    <div className="error-state">
      <div className="error-icon">⚠️</div>
      <p className="error-message">{error}</p>
      {needsToken && (
        <button className="error-token-btn" onClick={() => setShowTokenModal(true)}>
          Add GitHub Token
        </button>
      )}

      {showTokenModal && <TokenModal onClose={() => setShowTokenModal(false)} />}
    </div>
  );
}