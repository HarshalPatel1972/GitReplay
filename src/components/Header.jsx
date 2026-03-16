import { Link } from 'react-router-dom';
import { MarkGithubIcon } from '@primer/octicons-react';
import './Header.css';

export default function Header({ repoInfo }) {
  return (
    <header className="global-header">
      <Link to="/" className="header-logo">
        <MarkGithubIcon size={24} />
        <span>GitReplay</span>
      </Link>
      {repoInfo && (
        <div className="header-repo-info">
          <span className="header-slash">/</span>
          <a href={`https://github.com/${repoInfo.owner}`} target="_blank" rel="noreferrer" className="header-link">
            {repoInfo.owner}
          </a>
          <span className="header-slash">/</span>
          <a href={`https://github.com/${repoInfo.owner}/${repoInfo.repo}`} target="_blank" rel="noreferrer" className="header-link header-repo-name">
            {repoInfo.repo}
          </a>
        </div>
      )}
    </header>
  );
}