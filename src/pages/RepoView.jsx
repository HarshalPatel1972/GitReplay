import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CommitSidebar from '../components/CommitSidebar';
import PreviewPanel from '../components/PreviewPanel';
import { getRepoInfo, getCommits } from '../utils/github';
import { getCached, setCached } from '../utils/cache';
import { renderAtCommit } from '../utils/render';
import './RepoView.css';

export default function RepoView() {
  const { owner, repo, sha } = useParams();
  const navigate = useNavigate();

  const [repoInfo, setRepoInfo] = useState(null);
  const [commits, setCommits] = useState([]);
  const [selectedSha, setSelectedSha] = useState(sha || null);
  const [previewHtml, setPreviewHtml] = useState('');
  const [loadingCommits, setLoadingCommits] = useState(true);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [error, setError] = useState(null);

  // Load commits on mount
  useEffect(() => {
    loadCommits();
  }, [owner, repo]);

  // Load preview when selected SHA changes
  useEffect(() => {
    if (selectedSha) {
      loadPreview(selectedSha);
      // Update URL
      navigate(`/${owner}/${repo}/commit/${selectedSha}`, { replace: true });
    }
  }, [selectedSha]);

  async function loadCommits() {
    setLoadingCommits(true);
    setError(null);

    try {
      const cacheKey = `commits:${owner}/${repo}`;
      let commitData = getCached(cacheKey);

      if (!commitData) {
        const [info, commitsData] = await Promise.all([
          getRepoInfo(owner, repo),
          getCommits(owner, repo)
        ]);
        commitData = { info, commits: commitsData };
        setCached(cacheKey, commitData);
      }

      setRepoInfo(commitData.info);
      setCommits(commitData.commits);

      // Select first commit if none selected
      const initialSha = sha || commitData.commits[0]?.sha;
      if (initialSha) setSelectedSha(initialSha);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingCommits(false);
    }
  }

  async function loadPreview(commitSha) {
    setLoadingPreview(true);
    setPreviewHtml('');

    try {
      const result = await renderAtCommit(owner, repo, commitSha);

      if (result.error) {
        handlePreviewError(result);
        return;
      }

      setPreviewHtml(result.html);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingPreview(false);
    }
  }

  function handlePreviewError(result) {
    if (result.error === 'framework') {
      setError(
        `This repo uses ${result.framework}. GitReplay previews static HTML repos. ` +
        `Try a portfolio or landing page repo.`
      );
    } else if (result.error === 'no-html') {
      setError('No HTML files found in this repository at this commit.');
    }
    setLoadingPreview(false);
  }

  // Keyboard navigation
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') navigateCommit(-1);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') navigateCommit(1);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commits, selectedSha]);

  function navigateCommit(direction) {
    const currentIndex = commits.findIndex(c => c.sha === selectedSha);
    const nextIndex = currentIndex + direction;
    if (nextIndex >= 0 && nextIndex < commits.length) {
      setSelectedSha(commits[nextIndex].sha);
    }
  }

  const currentIndex = commits.findIndex(c => c.sha === selectedSha);
  const currentCommit = commits[currentIndex];

  return (
    <div className="repo-view">

      <Header repoInfo={{ owner, repo }} />

      <div className="repo-view-body">

        {/* Left: Commit sidebar */}
        <CommitSidebar
          commits={commits}
          selectedSha={selectedSha}
          onSelectCommit={setSelectedSha}
          loading={loadingCommits}
        />

        {/* Right: Preview panel */}
        <PreviewPanel
          html={previewHtml}
          loading={loadingPreview}
          error={error}
          commit={currentCommit}
          owner={owner}
          repo={repo}
          currentSha={selectedSha}
          onPrev={() => navigateCommit(1)}
          onNext={() => navigateCommit(-1)}
          hasPrev={currentIndex < commits.length - 1}
          hasNext={currentIndex > 0}
        />

      </div>

    </div>
  );
}