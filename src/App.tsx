import React, { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { SiteContentProvider } from './context/SiteContentContext';
import { AdminPage } from './pages/AdminPage';
import { CommitteePage } from './pages/CommitteePage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProceedingsPage } from './pages/ProceedingsPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { SchedulePage } from './pages/SchedulePage';
import { ScientificJourneyPage } from './pages/ScientificJourneyPage';
import { PageId } from './types/sebio';

const VALID_PAGES: PageId[] = [
  'home',
  'cronograma',
  'inscricoes',
  'jornada',
  'anais',
  'comissao',
  'galeria',
  'contato',
  'admin',
];

const ADMIN_SESSION_KEY = 'vsebio_admin_session';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'anapriscila';
    } catch {
      return false;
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

  const handleAdminLogin = (username: string) => {
    setIsAdmin(true);
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, username);
    } catch {
      // ignore
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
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
      case 'admin':
        return (
          <AdminPage
            isAuthenticated={isAdmin}
            onAdminLogin={handleAdminLogin}
            onAdminLogout={handleAdminLogout}
            onNavigate={handleNavigate}
          />
        );
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <SiteContentProvider>
      <div className="app-shell">
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          isAdmin={isAdmin}
        />

        <main className="main-content">{renderPage()}</main>

        <Footer onNavigate={handleNavigate} />

        <SearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={handleNavigate}
        />
      </div>
    </SiteContentProvider>
  );
};

export default App;
