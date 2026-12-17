import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  FileText,
  FlaskConical,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { EDITIONS_TIMELINE, EVENT_INFO, ORGANIZERS_AND_SUPPORT } from '../data/sebioData';
import { PageId } from '../types/sebio';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <FlaskConical size={15} />
              <span>Universidade Federal do Rio Grande · FURG</span>
            </div>
            <h1>
              <span className="plum-accent">V SEBio</span> — Simpósio de Engenharia Bioquímica e Bioprocessos
            </h1>
            <p className="hero-lead">
              Conectando estudantes, pesquisadores e profissionais da bioindústria em torno dos avanços em
              <strong> Engenharia Bioquímica, Bioprocessos e Biotecnologia</strong> — com palestras,
              mesas-redondas, minicursos e Jornada Científica com publicação em Anais.
            </p>

            <div className="hero-cta-row">
              <button type="button" className="btn btn-primary" onClick={() => go('inscricoes')}>
                Fazer Inscrição <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn-teal" onClick={() => go('jornada')}>
                Submeter Trabalho
              </button>
              <button type="button" className="btn btn-outline" onClick={() => go('cronograma')}>
                Ver Programação
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <strong>5ª Edição</strong>
                <span>Tradição desde 2012 na FURG</span>
              </div>
              <div className="stat-item">
                <strong>2010</strong>
                <span>Criação do curso de Eng. Bioquímica</span>
              </div>
              <div className="stat-item">
                <strong>2 Modalidades</strong>
                <span>Resumo Expandido &amp; Trabalho Completo</span>
              </div>
            </div>
          </div>

          <aside className="hero-brand-card">
            <img
              src="./images/logo-vsebio.png"
              alt="Logotipo Oficial do V SEBio"
              className="hero-logo-display"
            />
            <div className="hero-meta-grid">
              <div className="hero-meta-box">
                <span><MapPin size={13} /> Local</span>
                <strong>{EVENT_INFO.location}</strong>
              </div>
              <div className="hero-meta-box">
                <span><Calendar size={13} /> Realização</span>
                <strong>{EVENT_INFO.datesLabel}</strong>
              </div>
              <div className="hero-meta-box">
                <span><Users size={13} /> Organização</span>
                <strong>GTTEB &amp; DAEB · FURG</strong>
              </div>
              <div className="hero-meta-box">
                <span><Award size={13} /> Jornada</span>
                <strong>Pôsteres &amp; Destaques</strong>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Quick Access Feature Cards */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Acesso Rápido</span>
            <h2>Tudo o que você precisa para participar do V SEBio</h2>
            <p>
              Todas as funcionalidades oficiais do simpósio organizadas em uma experiência moderna, responsiva e intuitiva.
            </p>
          </div>

          <div className="grid-4">
            <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Calendar size={24} color="var(--plum)" />
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Programação Preliminar</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                Consulte palestras, minicursos, mesas-redondas e horários das sessões de pôsteres por dia.
              </p>
              <button type="button" className="btn btn-outline" onClick={() => go('cronograma')}>
                Ver cronograma
              </button>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <FileText size={24} color="var(--teal)" />
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Jornada Científica</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                Normas, templates oficiais de Resumo Expandido (graduação) e Trabalho Completo (pós-graduação).
              </p>
              <button type="button" className="btn btn-outline" onClick={() => go('jornada')}>
                Normas &amp; Templates
              </button>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <BookOpen size={24} color="var(--petrol)" />
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Anais Publicados</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                Acesse e baixe os Anais de edições anteriores (com ISBN) e trabalhos aceitos para referência.
              </p>
              <button type="button" className="btn btn-outline" onClick={() => go('anais')}>
                Explorar Anais
              </button>
            </article>

            <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Sparkles size={24} color="var(--plum)" />
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Inscrições SINSC</h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                Valores por categoria (Ouvintes e Apresentadores), prazos de lotes e pagamento via GRU.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => go('inscricoes')}>
                Inscrever-se
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* About SEBio & Course History */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', marginBottom: '42px' }}>
            <div>
              <span className="section-tag">Sobre o Simpósio</span>
              <h2 style={{ margin: '0 0 14px', fontSize: 'clamp(1.55rem, 2.6vw, 2.05rem)' }}>
                Trajetória da Engenharia Bioquímica na FURG
              </h2>
              <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                O curso de Engenharia Bioquímica da Universidade Federal do Rio Grande (FURG) entrou em
                funcionamento em março de 2010, formando engenheiros que atuam em programas de pós-graduação
                de excelência pelo país e em indústrias de base biotecnológica, química e de alimentos.
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: 0 }}>
                Consolidado desde 2012, o <strong>Simpósio de Engenharia Bioquímica e Bioprocessos (SEBio)</strong>
                promove a integração e troca de experiências entre profissionais do setor industrial, docentes e
                estudantes de Engenharia Bioquímica, Engenharia Química, Engenharia de Alimentos, Química e
                áreas correlatas de todo o Brasil.
              </p>
            </div>

            <div className="card" style={{ background: 'var(--bg)' }}>
              <h3 style={{ margin: '0 0 14px', fontSize: '1.1rem' }}>Organização &amp; Apoio Institucional</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {ORGANIZERS_AND_SUPPORT.organization.map((org) => (
                  <div
                    key={org.acronym}
                    style={{
                      background: '#ffffff',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      padding: '14px 16px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--plum)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {org.role}
                    </span>
                    <div style={{ fontWeight: 700, color: 'var(--petrol-dark)', marginTop: '2px' }}>
                      {org.acronym} — {org.name}
                    </div>
                  </div>
                ))}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    background: '#ffffff',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '14px 16px',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--teal)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Apoio Institucional
                    </span>
                    <div style={{ fontWeight: 700, color: 'var(--petrol-dark)' }}>
                      Universidade Federal do Rio Grande (FURG)
                    </div>
                  </div>
                  <img src="./images/logo-furg.png" alt="Logotipo FURG" style={{ height: '42px', width: 'auto' }} />
                </div>
              </div>
            </div>
          </div>

          <div className="section-head" style={{ marginBottom: '22px' }}>
            <span className="section-tag">Linha do Tempo</span>
            <h2>Histórico das Edições (2012 — V SEBio)</h2>
          </div>

          <div className="editions-grid">
            {EDITIONS_TIMELINE.map((ed) => (
              <article key={ed.edition} className={`edition-card ${ed.current ? 'current' : ''}`}>
                <span className="edition-year">{ed.year}</span>
                <h4>{ed.edition}</h4>
                <p>{ed.highlight}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
