import React, { useState } from 'react';
import { Menu, Search, ShieldCheck, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { PageId } from '../types/sebio';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSearch: () => void;
  isAdmin: boolean;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'cronograma', label: 'Programação' },
  { id: 'inscricoes', label: 'Inscrições' },
  { id: 'jornada', label: 'Jornada Científica' },
  { id: 'anais', label: 'Anais' },
  { id: 'comissao', label: 'Comissão' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'contato', label: 'Contato' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenSearch,
  isAdmin,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { content } = useSiteContent();

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="announcement-bar">
        <div className="container announcement-bar-inner">
          <span className="announcement-pill">{content.eventInfo.shortName} · FURG</span>
          <span>{content.eventInfo.announcement}</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <button
            type="button"
            className="nav-brand"
            onClick={() => handleSelect('home')}
            aria-label="Página inicial do V SEBio"
          >
            <img
              src="./images/logo-vsebio.png"
              alt="Logo V SEBio — V Simpósio de Engenharia Bioquímica e Bioprocessos"
              className="nav-logo-img"
            />
          </button>

          <nav className="nav-links" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={onOpenSearch}
              aria-label="Pesquisar no site"
            >
              <Search size={15} />
              <span className="search-label">Pesquisar...</span>
              <span className="kbd">Ctrl K</span>
            </button>

            {isAdmin && (
              <button
                type="button"
                className="auth-nav-btn"
                onClick={() => handleSelect('admin')}
                title="Voltar ao Painel Administrativo"
              >
                <ShieldCheck size={15} />
                <span>Admin</span>
              </button>
            )}

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Alternar menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
          {isAdmin && (
            <button
              type="button"
              className={`nav-item ${currentPage === 'admin' ? 'active' : ''}`}
              style={{ textAlign: 'left' }}
              onClick={() => handleSelect('admin')}
            >
              Painel Administrativo
            </button>
          )}
        </div>
      </header>
    </>
  );
};
