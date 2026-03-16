// components/Header.jsx
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import './Header.css';

export default function Header({ repoInfo }) {
  return (
    <header className="header">
      <Link to="/" className="header-logo">
        <span className="header-logo-mark">◈</span>
        <span className="header-logo-text">GitReplay</span>
      </Link>

      {repoInfo && (
        <div className="header-repo">
          <span className="header-repo-owner">{repoInfo.owner}/</span>
          <span className="header-repo-name">{repoInfo.repo}</span>
        </div>
      )}

      <div className="header-actions">
        <ThemeToggle />
      </div>
    </header>
  );
}