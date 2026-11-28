import { lazy, Suspense, useCallback, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer';
import { LogoIntroOverlay } from './components/LogoIntroOverlay';
import { Navbar } from './components/Navbar';
import { WhatsAppButton } from './components/WhatsAppButton';
import HomePage from './pages/HomePage';

const ServicePage = lazy(() => import('./pages/ServicePage'));

/** Reset scroll on page changes (the home page handles its own in-page section scrolling). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname !== '/') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  /** Scroll to a section on the home page, navigating there first when on another page. */
  const goToSection = useCallback(
    (sectionId: string) => {
      if (location.pathname === '/') {
        if (sectionId === 'hero') window.scrollTo({ top: 0, behavior: 'smooth' });
        else document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate('/', { state: { scrollTo: sectionId } });
      }
    },
    [location.pathname, navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface relative">
      <LogoIntroOverlay />
      <ScrollToTop />
      <Navbar onNavigate={goToSection} />

      <Suspense fallback={<div className="flex-1" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <Footer onNavigate={goToSection} />
      <WhatsAppButton />
    </div>
  );
}
