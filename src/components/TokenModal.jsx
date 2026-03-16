// components/TokenModal.jsx
import { useState, useEffect } from 'react';
import { XIcon, LinkExternalIcon } from '@primer/octicons-react';
import './TokenModal.css';

export default function TokenModal({ onClose }) {
  const [token, setToken] = useState(localStorage.getItem('gr_github_token') || '');
  const [rateLimit, setRateLimit] = useState(null);

  useEffect(() => {
    if (window._rateLimitRemaining !== undefined) {
      setRateLimit(window._rateLimitRemaining);
    }
  }, []);

  function handleSave() {
    if (token) {
      localStorage.setItem('gr_github_token', token);
    } else {
      localStorage.removeItem('gr_github_token');
    }
    window.location.reload(); // Reload to use the new token
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}><XIcon size={16} /></button>
        <h2 className="modal-title">GitHub Token</h2>
        <p className="modal-desc">
          Add a Personal Access Token to increase your API rate limit (5,000 req/hr) and access private repositories.
        </p>

        {rateLimit !== null && (
          <div className="modal-rate-limit">
            Rate limit remaining: <strong>{rateLimit}</strong>
          </div>
        )}

        <input
          type="password"
          className="modal-input"
          placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />

        <div className="modal-actions">
          <a href="https://github.com/settings/tokens/new" target="_blank" rel="noreferrer" className="modal-link">
            Create new token <LinkExternalIcon size={14} />
          </a>
          <button className="modal-save-btn" onClick={handleSave}>
            Save Target
          </button>
        </div>
      </div>
    </div>
  );
}