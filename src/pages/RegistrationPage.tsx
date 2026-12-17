import React from 'react';
import { CheckCircle2, CreditCard, ExternalLink, Info, Ticket } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export const RegistrationPage: React.FC = () => {
  const { content } = useSiteContent();
  const { eventInfo, registrationTiers } = content;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><Ticket size={14} /> Participação</span>
          <h1>Inscrições — V SEBio</h1>
          <p>
            As inscrições para o V SEBio são classificadas em duas categorias e realizadas oficialmente
            pela plataforma de inscrições da FURG (<strong>SINSC</strong>).
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '36px' }}>
            {registrationTiers.map((tier) => (
              <article key={tier.category} className={`pricing-card ${tier.featured ? 'featured' : ''}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <h2 style={{ margin: 0, fontSize: '1.35rem' }}>{tier.category}</h2>
                  {tier.featured && (
                    <span
                      style={{
                        background: 'var(--plum-soft)',
                        color: 'var(--plum)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      Jornada Científica
                    </span>
                  )}
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  {tier.audience}
                </p>

                <div className="price-row">
                  <div className="price-box">
                    <span>1º Lote (antecipado)</span>
                    <strong>{tier.lot1Price}</strong>
                  </div>
                  <div className="price-box">
                    <span>2º Lote (regular)</span>
                    <strong>{tier.lot2Price}</strong>
                  </div>
                </div>

                <ul className="check-list">
                  {tier.highlights.map((h) => (
                    <li key={h}>
                      <CheckCircle2 size={16} color="var(--teal)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={eventInfo.sinscUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${tier.featured ? 'btn-primary' : 'btn-teal'}`}
                >
                  Inscrever-se no SINSC FURG <ExternalLink size={15} />
                </a>
              </article>
            ))}
          </div>

          <div className="section-head" style={{ marginBottom: '18px' }}>
            <span className="section-tag">Tabela Comparativa</span>
            <h2>Categorias e Valores de Referência</h2>
          </div>

          <div className="data-table-wrap" style={{ marginBottom: '28px' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Valor — 1º Lote (R$)</th>
                  <th>Valor — 2º Lote (R$)</th>
                  <th>Forma de Pagamento</th>
                </tr>
              </thead>
              <tbody>
                {registrationTiers.map((tier) => (
                  <tr key={tier.category}>
                    <td><strong>{tier.category}</strong></td>
                    <td>{tier.lot1Price}</td>
                    <td>{tier.lot2Price}</td>
                    <td>GRU (gerada no SINSC)</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid-2">
            <div className="alert-box alert-teal">
              <CreditCard size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Formas de Pagamento (GRU):</strong>
                <p style={{ margin: '4px 0 0' }}>
                  O pagamento é realizado através de <strong>Guia de Recolhimento da União (GRU)</strong>, gerada
                  automaticamente durante o processo de inscrição no sistema{' '}
                  <a href={eventInfo.sinscUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                    {eventInfo.sinscUrl.replace(/^https?:\/\//, '')}
                  </a>.
                </p>
              </div>
            </div>

            <div className="alert-box alert-plum">
              <Info size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Atenção aos Apresentadores:</strong>
                <p style={{ margin: '4px 0 0' }}>
                  Cada inscrição na categoria Apresentador dá direito à apresentação de <strong>um trabalho</strong>.
                  Para constar nos Anais do evento, o autor apresentador deve estar com a inscrição confirmada dentro do prazo oficial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
