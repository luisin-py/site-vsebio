import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Images, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { GalleryPhoto } from '../types/sebio';

type EditionFilter = 'Todas' | GalleryPhoto['edition'];

export const GalleryPage: React.FC = () => {
  const { content } = useSiteContent();
  const galleryPhotos = content.galleryPhotos;
  const [edition, setEdition] = useState<EditionFilter>('Todas');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (edition === 'Todas') return galleryPhotos;
    return galleryPhotos.filter((p) => p.edition === edition);
  }, [galleryPhotos, edition]);

  const currentPhoto = selectedIndex !== null ? filtered[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, filtered.length]);

  const editions: EditionFilter[] = ['Todas', 'V SEBio', 'I SEBio', 'III SEBio'];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><Images size={14} /> Memória do Evento</span>
          <h1>Galeria de Fotos</h1>
          <p>
            Registros históricos das palestras, mesas-redondas, sessões e confraternizações do Simpósio de
            Engenharia Bioquímica e Bioprocessos na FURG. Clique em qualquer imagem para ampliar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tabs-row">
            {editions.map((ed) => (
              <button
                key={ed}
                type="button"
                className={`tab-pill plum ${edition === ed ? 'active' : ''}`}
                onClick={() => {
                  setEdition(ed);
                  setSelectedIndex(null);
                }}
              >
                {ed}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '40px 24px', color: 'var(--text-muted)' }}>
              Ainda não há fotografias cadastradas para a categoria <strong>{edition}</strong>. Novos registros podem ser
              adicionados facilmente em <code>src/data/sebioData.ts</code>.
            </div>
          ) : (
            <div className="gallery-grid">
              {filtered.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  className="photo-card"
                  onClick={() => setSelectedIndex(idx)}
                >
                  <div className="photo-thumb-wrap">
                    <img src={photo.src} alt={photo.title} loading="lazy" />
                  </div>
                  <div className="photo-meta">
                    <span>{photo.edition} · {photo.year}</span>
                    <h4>{photo.title}</h4>
                    <p>{photo.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {currentPhoto && selectedIndex !== null && (
        <div
          className="lightbox-backdrop"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img-area">
              <img src={currentPhoto.src} alt={currentPhoto.title} />
            </div>
            <div className="lightbox-bar">
              <div>
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--plum)', fontWeight: 700 }}>
                  {currentPhoto.edition} · {selectedIndex + 1} / {filtered.length}
                </span>
                <h3 style={{ margin: '2px 0 2px', fontSize: '1.05rem' }}>{currentPhoto.title}</h3>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>{currentPhoto.caption}</p>
              </div>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '8px 10px' }}
                  onClick={() => setSelectedIndex((selectedIndex - 1 + filtered.length) % filtered.length)}
                  aria-label="Foto anterior"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '8px 10px' }}
                  onClick={() => setSelectedIndex((selectedIndex + 1) % filtered.length)}
                  aria-label="Próxima foto"
                >
                  <ChevronRight size={16} />
                </button>
                <a href={currentPhoto.src} download className="btn btn-teal" style={{ padding: '8px 12px', fontSize: '0.82rem' }}>
                  <Download size={15} /> Baixar
                </a>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '8px 10px' }}
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Fechar visualização"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
