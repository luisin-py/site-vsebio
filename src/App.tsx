import React, { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { AuthPage } from './pages/AuthPage';
import { CommitteePage } from './pages/CommitteePage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProceedingsPage } from './pages/ProceedingsPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { SchedulePage } from './pages/SchedulePage';
import { ScientificJourneyPage } from './pages/ScientificJourneyPage';
import { AuthSession, PageId } from './types/sebio';

const VALID_PAGES: PageId[] = [
  'home',
  'cronograma',
  'inscricoes',
  'jornada',
  'anais',
  'comissao',
  'galeria',
  'contato',
  'acesso',
];

const SESSION_KEY = 'vsebio_auth_session';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [searchOpen, setSearchOpen] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? (JSON.parse(saved) as AuthSession) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (newSession: AuthSession) => {
    setSession(newSession);
    if (newSession.remember) {
      try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(newSession));
      } catch {
        // ignore storage errors
      }
    }
  };

  const handleLogout = () => {
    setSession(null);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'cronograma':
        return <SchedulePage />;
      case 'inscricoes':
        return <RegistrationPage />;
      case 'jornada':
        return <ScientificJourneyPage />;
      case 'anais':
        return <ProceedingsPage />;
      case 'comissao':
        return <CommitteePage />;
      case 'galeria':
        return <GalleryPage />;
      case 'contato':
        return <ContactPage />;
      case 'acesso':
        return <AuthPage session={session} onLogin={handleLogin} onLogout={handleLogout} />;
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        session={session}
      />

      <main className="main-content">{renderPage()}</main>

      <Footer onNavigate={handleNavigate} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default App;
