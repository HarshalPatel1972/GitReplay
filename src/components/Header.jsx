// components/Header.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RepoIcon, KeyIcon } from '@primer/octicons-react';
import ThemeToggle from './ThemeToggle';
import TokenModal from './TokenModal';
import './Header.css';

export default function Header({ repoInfo }) {
  const [showTokenModal, setShowTokenModal] = useState(false);
  const [rateLimit, setRateLimit] = useState(null);

  useEffect(() => {
    // Basic polling interval to update rate limit
    const interval = setInterval(() => {
      if (window._rateLimitRemaining !== undefined) {
        setRateLimit(window._rateLimitRemaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <Link to="/" className="header-logo">
        <span className="header-logo-mark"><RepoIcon size={24} /></span>
        <span className="header-logo-text">GitReplay</span>
      </Link>

      {repoInfo && (
        <div className="header-repo">
          <span className="header-repo-owner">{repoInfo.owner}/</span>
          <span className="header-repo-name">{repoInfo.repo}</span>
        </div>
      )}

      <div className="header-actions">
        {rateLimit !== null && rateLimit < 20 && (
          <span className="rate-limit-warning">
            {rateLimit} requests left
          </span>
        )}
        <button className="header-token-btn" onClick={() => setShowTokenModal(true)} title="GitHub Token Settings">
          <KeyIcon size={16} />
        </button>
        <ThemeToggle />
      </div>

      {showTokenModal && <TokenModal onClose={() => setShowTokenModal(false)} />}
    </header>
  );
}