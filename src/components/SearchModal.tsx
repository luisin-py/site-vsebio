import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  COMMITTEE_GROUPS,
  PROCEEDINGS_VOLUMES,
  REGISTRATION_TIERS,
  SCHEDULE_ITEMS,
  SUBMISSION_DOCUMENTS,
} from '../data/sebioData';
import { PageId } from '../types/sebio';

interface SearchEntry {
  title: string;
  subtitle: string;
  sectionLabel: string;
  page: PageId;
  searchText: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const index = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [
      {
        title: 'Inscrições via SINSC FURG e Pagamento via GRU',
        subtitle: 'Categorias Ouvintes e Apresentadores de Trabalhos',
        sectionLabel: 'Inscrições',
        page: 'inscricoes',
        searchText: 'inscricoes sinsc furg gru valores lote ouvintes apresentadores',
      },
      {
        title: 'Normas da Jornada Científica — Resumo Expandido e Trabalho Completo',
        subtitle: 'Submissão para estudantes de graduação e pós-graduação',
        sectionLabel: 'Jornada Científica',
        page: 'jornada',
        searchText: 'jornada cientifica resumo expandido trabalho completo submissao posteres',
      },
      {
        title: 'Formulário de Contato — Organização V SEBio',
        subtitle: 'Envie dúvidas para GTTEB / DAEB / FURG',
        sectionLabel: 'Contato',
        page: 'contato',
        searchText: 'contato email duvidas formulario furg rio grande',
      },
      {
        title: 'Logon / Logoff — Área do Participante e Organização',
        subtitle: 'Acesso com usuário e recuperação de senha',
        sectionLabel: 'Acesso',
        page: 'acesso',
        searchText: 'logon logoff login senha usuario acesso restrito',
      },
    ];

    for (const s of SCHEDULE_ITEMS) {
      items.push({
        title: s.title,
        subtitle: `${s.dayLabel} · ${s.time} · ${s.location}`,
        sectionLabel: 'Programação',
        page: 'cronograma',
        searchText: `${s.title} ${s.speaker ?? ''} ${s.description} ${s.type} programacao cronograma`.toLowerCase(),
      });
    }

    for (const doc of SUBMISSION_DOCUMENTS) {
      items.push({
        title: doc.title,
        subtitle: doc.description,
        sectionLabel: 'Jornada Científica',
        page: 'jornada',
        searchText: `${doc.title} ${doc.description} template normas`.toLowerCase(),
      });
    }

    for (const p of PROCEEDINGS_VOLUMES) {
      items.push({
        title: p.title,
        subtitle: `${p.edition} · ${p.isbn ?? p.year}`,
        sectionLabel: 'Anais',
        page: 'anais',
        searchText: `${p.title} ${p.edition} ${p.isbn ?? ''} anais pdf`.toLowerCase(),
      });
    }

    for (const tier of REGISTRATION_TIERS) {
      items.push({
        title: `Categoria: ${tier.category} (${tier.lot1Price} / ${tier.lot2Price})`,
        subtitle: tier.audience,
        sectionLabel: 'Inscrições',
        page: 'inscricoes',
        searchText: `${tier.category} ${tier.audience} ${tier.lot1Price} ${tier.lot2Price}`.toLowerCase(),
      });
    }

    for (const grp of COMMITTEE_GROUPS) {
      items.push({
        title: `${grp.label} (${grp.members.length} integrantes)`,
        subtitle: grp.members.slice(0, 4).join(', ') + '...',
        sectionLabel: 'Comissão',
        page: 'comissao',
        searchText: `${grp.label} ${grp.members.join(' ')} comissao organizadora comite cientifico`.toLowerCase(),
      });
    }

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 7);
    return index
      .filter((item) => item.searchText.includes(q) || item.title.toLowerCase().includes(q))
      .slice(0, 12);
  }, [index, query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Pesquisar no site">
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} color="var(--teal)" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar programação, inscrições, normas, anais ou comissão..."
          />
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
            aria-label="Fechar pesquisa"
          >
            <X size={18} />
          </button>
        </div>

        <div className="search-results">
          {results.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Nenhum resultado encontrado para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={`${item.page}-${idx}`}
                type="button"
                className="search-result-btn"
                onClick={() => {
                  onNavigate(item.page);
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--plum)', textTransform: 'uppercase' }}>
                    {item.sectionLabel}
                  </span>
                  <ArrowRight size={14} color="var(--text-light)" />
                </div>
                <strong style={{ fontSize: '0.92rem', color: 'var(--petrol-dark)' }}>{item.title}</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.subtitle}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
