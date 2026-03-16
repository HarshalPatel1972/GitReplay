import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import RepoView from './pages/RepoView';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/:owner/:repo" element={<RepoView />} />
        <Route path="/:owner/:repo/commit/:sha" element={<RepoView />} />
      </Routes>
    </BrowserRouter>
  );
}