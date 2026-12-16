import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { LoaderCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useScrollManager } from './hooks/useScrollManager';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));

export default function App() {
  useScrollManager();

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        className="btn btn-solid fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0"
        onClick={() => document.getElementById('main')?.focus()}
      >
        Skip to content
      </button>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={
            <div role="status" className="grid min-h-screen place-items-center">
              <LoaderCircle className="animate-spin text-violet" aria-hidden />
              <span className="sr-only">Loading page</span>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </MotionConfig>
  );
}
