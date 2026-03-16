'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Header from './Header';
import CommitSidebar from './CommitSidebar';
import PreviewPanel from './PreviewPanel';
import CommitStory from './CommitStory';
import { getCommits, getRepoInfo } from '@/lib/github';
import { detectRepoType, getRepoTypeMessage } from '@/lib/detect';
import * as cache from '@/lib/cache';

export default function RepoView({ initialSha }) {
  const { owner, repo } = useParams();
  const router = useRouter();

  const [commits,     setCommits]     = useState([]);
  const [selectedSha, setSelectedSha] = useState(
    initialSha ?? null
  );
  const [repoType,    setRepoType]    = useState(null);
  const [repoInfo,    setRepoInfo]    = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [error,       setError]       = useState(null);
  const [page,        setPage]        = useState(1);
  const [hasMore,     setHasMore]     = useState(true);

  // Load commits on mount
  useEffect(() => {
    loadInitial();
  }, [owner, repo]);

  // Detect repo type when SHA changes
  useEffect(() => {
    if (!selectedSha) return;
    setPreviewLoading(true);
    detectRepoType(owner, repo, selectedSha)
      .then(type => {
        setRepoType(type);
        setPreviewLoading(false);
      })
      .catch(() => setPreviewLoading(false));

    // Update URL
    router.replace(
      `/${owner}/${repo}/commit/${selectedSha}`,
      { scroll: false }
    );
  }, [selectedSha]);

  async function loadInitial() {
    setLoading(true);
    setError(null);

    try {
      const cacheKey = `commits:${owner}/${repo}:1`;
      let data = cache.get(cacheKey);

      if (!data) {
        const [info, commits] = await Promise.all([
          getRepoInfo(owner, repo),
          getCommits(owner, repo, 1),
        ]);
        data = { info, commits };
        cache.set(cacheKey, data);
      }

      setRepoInfo(data.info);
      setCommits(data.commits);
      setHasMore(data.commits.length === 30);

      // Select first commit if none specified
      if (!selectedSha && data.commits.length > 0) {
        setSelectedSha(data.commits[0].sha);
      }
    } catch (err) {
      setError({ title: 'Could not load repository',
                 body: err.message });
    } finally {
      setLoading(false);
    }
  }

  async function loadMore() {
    const next = page + 1;
    const cacheKey = `commits:${owner}/${repo}:${next}`;
    let data = cache.get(cacheKey);

    if (!data) {
      data = await getCommits(owner, repo, next);
      cache.set(cacheKey, data);
    }

    setCommits(prev => [...prev, ...data]);
    setHasMore(data.length === 30);
    setPage(next);
  }

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')
        navigate(-1);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight')
        navigate(1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [commits, selectedSha]);

  function navigate(dir) {
    const idx = commits.findIndex(c => c.sha === selectedSha);
    const next = idx + dir;
    if (next >= 0 && next < commits.length) {
      setSelectedSha(commits[next].sha);
    }
  }

  const currentIndex  = commits.findIndex(
    c => c.sha === selectedSha
  );
  const currentCommit = commits[currentIndex];
  const isFramework   = repoType && repoType !== 'static';

  return (
    <div className="h-screen flex flex-col overflow-hidden
                     bg-bg">

      <Header owner={owner} repo={repo} />

      {/* Main body */}
      <div className="flex-1 flex overflow-hidden min-h-0">

        {/* Left: Commit sidebar */}
        <CommitSidebar
          commits={commits}
          selectedSha={selectedSha}
          onSelect={setSelectedSha}
          loading={loading}
          totalCount={repoInfo?.size ?? commits.length}
          onLoadMore={loadMore}
          hasMore={hasMore}
        />

        {/* Right: Preview + Story */}
        <div className="flex-1 flex flex-col overflow-hidden
                         min-w-0">

          {/* Preview panel — always shown */}
          <PreviewPanel
            owner={owner}
            repo={repo}
            sha={selectedSha}
            repoType={repoType}
            commit={currentCommit}
            onOlder={() => navigate(1)}
            onNewer={() => navigate(-1)}
            hasOlder={currentIndex < commits.length - 1}
            hasNewer={currentIndex > 0}
            loading={previewLoading}
            error={error}
          />

          {/* Commit Story — shown for framework repos */}
          {isFramework && selectedSha && (
            <div className="flex-shrink-0 max-h-72
                             overflow-y-auto">
              <CommitStory
                owner={owner}
                repo={repo}
                sha={selectedSha}
              />
            </div>
          )}

        </div>

      </div>
    </div>
  );
}