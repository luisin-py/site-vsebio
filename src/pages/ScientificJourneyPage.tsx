import React from 'react';
import { Award, CheckCircle2, Download, ExternalLink, FileCheck2, FileText, GraduationCap } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export const ScientificJourneyPage: React.FC = () => {
  const { content } = useSiteContent();
  const { eventInfo, submissionDocuments } = content;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><FileCheck2 size={14} /> Submissão de Trabalhos</span>
          <h1>Jornada Científica — V SEBio</h1>
          <p>
            Apresente sua pesquisa na forma de <strong>Resumo Expandido</strong> (graduação) ou{' '}
            <strong>Trabalho Completo</strong> (pós-graduação), com publicação nos Anais do evento e
            concorrência à premiação de Trabalhos Destaque.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '36px' }}>
            <article className="card" style={{ borderTop: '4px solid var(--teal)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <GraduationCap size={24} color="var(--teal)" />
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Resumo Expandido</h2>
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                Modalidade destinada a <strong>estudantes de graduação</strong> (Iniciação Científica, TCC,
                extensão e projetos em Engenharia Bioquímica, Bioprocessos e áreas correlatas).
              </p>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                <li><CheckCircle2 size={16} color="var(--teal)" /><span>Apresentação em formato pôster ou sessão oral selecionada</span></li>
                <li><CheckCircle2 size={16} color="var(--teal)" /><span>Formatação obrigatória conforme template oficial</span></li>
                <li><CheckCircle2 size={16} color="var(--teal)" /><span>Avaliação pelo Comitê Científico do V SEBio</span></li>
              </ul>
            </article>

            <article className="card" style={{ borderTop: '4px solid var(--plum)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <Award size={24} color="var(--plum)" />
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Trabalho Completo</h2>
              </div>
              <p style={{ color: 'var(--text-muted)', marginTop: 0 }}>
                Modalidade destinada a <strong>estudantes de pós-graduação</strong> (mestrado, doutorado) e
                pesquisadores com resultados consolidados em bioprocessos e biotecnologia.
              </p>
              <ul className="check-list" style={{ marginBottom: 0 }}>
                <li><CheckCircle2 size={16} color="var(--plum)" /><span>Publicação integral nos Anais do V SEBio (com ISBN)</span></li>
                <li><CheckCircle2 size={16} color="var(--plum)" /><span>Apresentação na Jornada Científica durante o evento</span></li>
                <li><CheckCircle2 size={16} color="var(--plum)" /><span>Elegível à menção honrosa de Trabalho Destaque</span></li>
              </ul>
            </article>
          </div>

          <div className="section-head" style={{ marginBottom: '18px' }}>
            <span className="section-tag">Normas Gerais</span>
            <h2>Regras Essenciais para Submissão e Publicação</h2>
          </div>

          <div className="card" style={{ marginBottom: '36px' }}>
            <ul className="check-list" style={{ marginBottom: '18px' }}>
              <li>
                <CheckCircle2 size={17} color="var(--plum)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>As inscrições e submissões são realizadas exclusivamente pela plataforma oficial da FURG: <strong>sinsc.furg.br</strong>.</span>
              </li>
              <li>
                <CheckCircle2 size={17} color="var(--plum)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>O autor que apresentará o resumo expandido ou trabalho completo deverá estar regularmente inscrito no evento.</span>
              </li>
              <li>
                <CheckCircle2 size={17} color="var(--plum)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Para que o trabalho aprovado seja publicado nos Anais do evento, o autor apresentador deve confirmar o pagamento da inscrição (via GRU) dentro do prazo estabelecido pela organização.</span>
              </li>
              <li>
                <CheckCircle2 size={17} color="var(--plum)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Cada inscrição na categoria Apresentador dá direito à apresentação de <strong>um (1) trabalho</strong>.</span>
              </li>
            </ul>
            <a
              href={eventInfo.sinscUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Acessar SINSC FURG para Submissão <ExternalLink size={15} />
            </a>
          </div>

          <div className="section-head" style={{ marginBottom: '18px' }}>
            <span className="section-tag">Central de Downloads</span>
            <h2>Normas, Templates e Referências</h2>
          </div>

          <div className="grid-3">
            {submissionDocuments.map((doc) => (
              <article key={doc.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <FileText size={22} color={doc.category === 'template' ? 'var(--plum)' : 'var(--teal)'} />
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-light)' }}>{doc.format}</span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1rem' }}>{doc.title}</h3>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', flex: 1 }}>
                  {doc.description}
                </p>
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Download size={15} /> Baixar Documento
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
