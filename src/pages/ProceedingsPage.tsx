import React, { useState } from 'react';
import { BookOpen, Check, Copy, Download, Search } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export const ProceedingsPage: React.FC = () => {
  const { content } = useSiteContent();
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = content.proceedingsVolumes.filter((v) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return `${v.edition} ${v.title} ${v.isbn ?? ''} ${v.summary}`.toLowerCase().includes(q);
  });

  const handleCopyCitation = async (edition: string, title: string, year: number, isbn?: string) => {
    const citation = `FURG. ${title}. Rio Grande: Universidade Federal do Rio Grande (FURG), ${year}.${isbn ? ` ${isbn}.` : ''}`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(edition);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><BookOpen size={14} /> Repositório Científico</span>
          <h1>Anais da Jornada Científica</h1>
          <p>
            Consulte e faça o download dos Anais publicados nas edições do Simpósio de Engenharia Bioquímica e Bioprocessos (FURG).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '460px', marginBottom: '26px', position: 'relative' }}>
            <Search
              size={17}
              color="var(--text-light)"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: '40px' }}
              placeholder="Filtrar por edição, título ou ISBN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filtered.map((vol) => (
              <article
                key={vol.edition}
                className="card"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '20px',
                  flexWrap: 'wrap',
                  borderLeft: `4px solid ${vol.status === 'disponivel' ? 'var(--teal)' : 'var(--plum)'}`,
                }}
              >
                <div style={{ flex: '1 1 420px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                    <span
                      style={{
                        background: vol.status === 'disponivel' ? 'var(--teal-soft)' : 'var(--plum-soft)',
                        color: vol.status === 'disponivel' ? 'var(--petrol)' : 'var(--plum)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {vol.edition} · {vol.year}
                    </span>
                    {vol.isbn && (
                      <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>
                        {vol.isbn}
                      </span>
                    )}
                  </div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.12rem' }}>{vol.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{vol.summary}</p>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {vol.downloadUrl ? (
                    <a
                      href={vol.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Download size={16} /> Baixar PDF
                    </a>
                  ) : (
                    <span
                      style={{
                        padding: '10px 16px',
                        borderRadius: '10px',
                        background: 'var(--surface-muted)',
                        color: 'var(--text-muted)',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                      }}
                    >
                      Publicação pós-evento
                    </span>
                  )}

                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => handleCopyCitation(vol.edition, vol.title, vol.year, vol.isbn)}
                  >
                    {copiedId === vol.edition ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copiedId === vol.edition ? 'Citação Copiada' : 'Copiar Citação'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
