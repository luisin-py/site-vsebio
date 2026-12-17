import React, { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export const CommitteePage: React.FC = () => {
  const { content } = useSiteContent();
  const committeeGroups = content.committeeGroups;
  const [activeGroup, setActiveGroup] = useState<string>('todos');
  const [search, setSearch] = useState('');

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return committeeGroups.filter((g) => activeGroup === 'todos' || g.id === activeGroup)
      .map((g) => ({
        ...g,
        members: q ? g.members.filter((m) => m.toLowerCase().includes(q)) : g.members,
      }))
      .filter((g) => g.members.length > 0);
  }, [committeeGroups, activeGroup, search]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><Users size={14} /> Equipe &amp; Avaliação</span>
          <h1>Comissão Organizadora &amp; Comitê Científico</h1>
          <p>
            Docentes, pós-graduandos, pesquisadores e estudantes (GTTEB / DAEB) responsáveis pela realização e
            avaliação científica do Simpósio de Engenharia Bioquímica e Bioprocessos.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginBottom: '24px' }}>
            <div className="tabs-row" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`tab-pill plum ${activeGroup === 'todos' ? 'active' : ''}`}
                onClick={() => setActiveGroup('todos')}
              >
                Todos os Grupos
              </button>
              {committeeGroups.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`tab-pill plum ${activeGroup === g.id ? 'active' : ''}`}
                  onClick={() => setActiveGroup(g.id)}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: '260px', flex: '0 1 300px' }}>
              <Search
                size={16}
                color="var(--text-light)"
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: '36px', paddingTop: '9px', paddingBottom: '9px' }}
                placeholder="Buscar integrante..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {filteredGroups.map((group) => (
              <section key={group.id} className="card">
                <div style={{ marginBottom: '16px' }}>
                  <h2 style={{ margin: '0 0 4px', fontSize: '1.22rem' }}>
                    {group.label}{' '}
                    <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--plum)' }}>
                      ({group.members.length})
                    </span>
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>{group.description}</p>
                </div>

                <div className="grid-3" style={{ gap: '10px' }}>
                  {group.members.map((member) => (
                    <div
                      key={member}
                      style={{
                        background: 'var(--surface-muted)',
                        border: '1px solid var(--border)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        color: 'var(--petrol-dark)',
                      }}
                    >
                      {member}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
