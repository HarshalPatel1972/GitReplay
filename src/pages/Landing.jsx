import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RepoIcon, ArrowRightIcon } from '@primer/octicons-react';
import Header from '../components/Header';
import { parseGitHubUrl } from '../utils/url';
import './Landing.css';

export default function Landing() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = parseGitHubUrl(input);

    if (!parsed) {
      setError('Please enter a valid GitHub repo URL or username/repo');
      return;
    }

    navigate(`/${parsed.owner}/${parsed.repo}`);
  }

  return (
    <div className="landing">
      <Header />

      <main className="landing-main">

        {/* Logo */}
        <div className="landing-logo"><RepoIcon size={48} /></div>

        {/* Heading */}
        <h1 className="landing-title">GitReplay</h1>
        <p className="landing-subtitle">
          Every version of your website.<br />
          One click away.
        </p>

        {/* Input */}
        <form className="landing-form" onSubmit={handleSubmit}>
          <div className="landing-input-wrapper">
            <input
              className="landing-input"
              type="text"
              placeholder="github.com/username/repo"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setError('');
              }}
              autoFocus
            />
            <button className="landing-btn" type="submit">
              <ArrowRightIcon size={16} />
            </button>
          </div>
          {error && <p className="landing-error">{error}</p>}
        </form>

        {/* Example repos */}
        <div className="landing-examples">
          <span className="landing-examples-label">Try it with:</span>
          {[
            { owner: 'HarshalPatel1972', repo: 'Glance' },
            { owner: 'HarshalPatel1972', repo: 'vibecheck' },
          ].map(({ owner, repo }) => (
            <button
              key={repo}
              className="landing-example-btn"
              onClick={() => navigate(`/${owner}/${repo}`)}
            >
              {repo}
            </button>
          ))}
        </div>

      </main>
    </div>
  );
}