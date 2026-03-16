import RepoView from '@/components/RepoView';
export default function CommitPage({ params }) {
  return <RepoView initialSha={params.sha} />;
}