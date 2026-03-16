import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import './Landing.css';

export default function Landing() {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!url.trim()) return;

    let cleanUrl = url.trim().replace(/\/$/, '');
    
    // Auto-prepend https://github.com/ if they just pasted "owner/repo"
    if (!cleanUrl.startsWith('http') && cleanUrl.includes('/')) {
      cleanUrl = `https://github.com/${cleanUrl}`;
    }

    try {
      const parsed = new URL(cleanUrl);
      if (parsed.hostname !== 'github.com') {
        throw new Error('Please enter a valid github.com URL');
      }

      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts.length < 2) {
        throw new Error('URL must include both an owner and a repository');
      }

      const [owner, repo] = parts;
      navigate(`/${owner}/${repo}`);

    } catch (err) {
      setError(err.message || 'Invalid URL format');
    }
  }

  return (
    <div className="landing-layout">
      <Header />
      <main className="landing-main">
        <h1 className="landing-title">GitReplay</h1>
        <p className="landing-subtitle">Time-travel through any static GitHub repository.</p>
        
        <form onSubmit={handleSubmit} className="landing-form">
          <input
            type="text"
            className="landing-input"
            placeholder="paste github repo url..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            spellCheck="false"
            autoComplete="off"
            autoFocus
          />
          <button type="submit" className="landing-btn">Replay</button>
        </form>
        {error && <div className="landing-error">{error}</div>}
      </main>
    </div>
  );
}