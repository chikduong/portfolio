import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { VideoWorkPage } from './pages/VideoWorkPage';
import { StillWorkPage } from './pages/StillWorkPage';
import { VideoDetailPage } from './pages/VideoDetailPage/VideoDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ErrorBoundary } from './components/ErrorBoundary/ErrorBoundary';
import { ScrollToTop } from './components/ScrollToTop';

function AppRoutes() {
  const { pathname } = useLocation();

  return (
    <ErrorBoundary resetKey={pathname}>
      <Routes>
        <Route path="/" element={<VideoWorkPage />} />
        <Route path="/still" element={<StillWorkPage />} />
        <Route path="/video/:id" element={<VideoDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        {/* Unknown links go home instead of showing a blank page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ErrorBoundary>
  );
}

// HashRouter keeps routes after the # so refreshes and shared deep links
// work on GitHub Pages without any server-side rewrite rules.
export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <AppRoutes />
    </HashRouter>
  );
}
