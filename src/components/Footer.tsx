import React from 'react';
import { ArrowUp, ExternalLink, Lock } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { ORGANIZERS_AND_SUPPORT } from '../data/sebioData';
import { PageId } from '../types/sebio';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { content } = useSiteContent();
  const { eventInfo } = content;

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo-plate">
              <img src="./images/logo-vsebio.png" alt="V SEBio FURG" />
            </div>
            <p style={{ margin: '0 0 10px', fontSize: '0.88rem' }}>
              {eventInfo.fullName} — {eventInfo.institution}.
            </p>
            <p style={{ margin: 0, fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>
              {eventInfo.location}
            </p>
          </div>

          <div>
            <h4>Navegação</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => go('home')}>Home</button></li>
              <li><button type="button" onClick={() => go('cronograma')}>Programação Preliminar</button></li>
              <li><button type="button" onClick={() => go('inscricoes')}>Inscrições</button></li>
              <li><button type="button" onClick={() => go('jornada')}>Jornada Científica</button></li>
              <li><button type="button" onClick={() => go('anais')}>Anais da Jornada</button></li>
            </ul>
          </div>

          <div>
            <h4>Institucional</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => go('comissao')}>Comissão Organizadora</button></li>
              <li><button type="button" onClick={() => go('galeria')}>Galeria de Fotos</button></li>
              <li><button type="button" onClick={() => go('contato')}>Contato</button></li>
              <li>
                <a href={eventInfo.sinscUrl} target="_blank" rel="noopener noreferrer">
                  Plataforma SINSC FURG <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('admin')}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', opacity: 0.72 }}
                >
                  <Lock size={12} /> Área Administrativa
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4>Organização &amp; Apoio</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
              {ORGANIZERS_AND_SUPPORT.organization.map((org) => (
                <div key={org.acronym}>
                  <strong style={{ color: '#ffffff' }}>{org.acronym}</strong> — {org.name}
                </div>
              ))}
              <a
                href={eventInfo.furgUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginTop: '8px',
                  background: '#ffffff',
                  color: 'var(--petrol-dark)',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  width: 'fit-content',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                }}
              >
                <img src="./images/logo-furg.png" alt="Logo FURG" style={{ height: '26px', width: 'auto' }} />
                <span>FURG · Apoio</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {eventInfo.fullName} ({eventInfo.shortName} · FURG)</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(255,255,255,0.12)',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '999px',
              padding: '6px 14px',
              cursor: 'pointer',
              fontSize: '0.8rem',
              fontWeight: 600,
            }}
          >
            <ArrowUp size={14} /> Voltar ao Topo
          </button>
        </div>
      </div>
    </footer>
  );
};
