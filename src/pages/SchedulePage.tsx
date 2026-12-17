import React, { useMemo, useState } from 'react';
import { Calendar, Clock, Info, MapPin, Printer, User } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { ActivityType } from '../types/sebio';

const TYPE_LABELS: Record<ActivityType | 'todos', string> = {
  todos: 'Todas as atividades',
  abertura: 'Abertura & Premiação',
  palestra: 'Palestras',
  'mesa-redonda': 'Mesa-Redonda',
  minicurso: 'Minicursos',
  posteres: 'Jornada & Pôsteres',
  intervalo: 'Networking',
};

export const SchedulePage: React.FC = () => {
  const { content } = useSiteContent();
  const scheduleItems = content.scheduleItems;
  const [selectedDay, setSelectedDay] = useState<number>(0); // 0 = todos
  const [selectedType, setSelectedType] = useState<ActivityType | 'todos'>('todos');

  const days = useMemo(() => {
    const map = new Map<number, string>();
    for (const item of scheduleItems) {
      if (!map.has(item.day)) map.set(item.day, item.dayLabel);
    }
    return Array.from(map.entries());
  }, [scheduleItems]);

  const filtered = useMemo(() => {
    return scheduleItems.filter((item) => {
      const matchDay = selectedDay === 0 || item.day === selectedDay;
      const matchType = selectedType === 'todos' || item.type === selectedType;
      return matchDay && matchType;
    });
  }, [scheduleItems, selectedDay, selectedType]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><Calendar size={14} /> Cronograma Oficial</span>
          <h1>Programação Preliminar — V SEBio</h1>
          <p>
            Grade interativa do V Simpósio de Engenharia Bioquímica e Bioprocessos. Filtre por dia ou modalidade
            de atividade e imprima sua agenda.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="alert-box alert-teal" style={{ marginBottom: '24px', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <Info size={18} />
              <span>
                <strong>Nota:</strong> Esta é a programação preliminar do evento e está aberta a possíveis alterações pela Comissão Organizadora.
              </span>
            </div>
            <button type="button" className="btn btn-outline no-print" onClick={() => window.print()} style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
              <Printer size={15} /> Imprimir Programação
            </button>
          </div>

          <div className="tabs-row no-print">
            <button
              type="button"
              className={`tab-pill plum ${selectedDay === 0 ? 'active' : ''}`}
              onClick={() => setSelectedDay(0)}
            >
              Todos os Dias
            </button>
            {days.map(([day, label]) => (
              <button
                key={day}
                type="button"
                className={`tab-pill plum ${selectedDay === day ? 'active' : ''}`}
                onClick={() => setSelectedDay(day)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="tabs-row no-print">
            {(Object.keys(TYPE_LABELS) as Array<ActivityType | 'todos'>).map((t) => (
              <button
                key={t}
                type="button"
                className={`tab-pill ${selectedType === t ? 'active' : ''}`}
                onClick={() => setSelectedType(t)}
              >
                {TYPE_LABELS[t]}
              </button>
            ))}
          </div>

          <div className="schedule-list">
            {filtered.map((item) => (
              <article key={item.id} className={`schedule-item type-${item.type}`}>
                <div>
                  <div className="schedule-time" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} /> {item.time}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: '2px' }}>
                    Dia {item.day}
                  </div>
                  <span className="type-badge">{TYPE_LABELS[item.type]}</span>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>{item.title}</h3>
                  <p style={{ margin: '0 0 10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    {item.description}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '0.82rem', color: 'var(--text-light)' }}>
                    {item.speaker && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                        <User size={14} color="var(--plum)" /> {item.speaker}
                      </span>
                    )}
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <MapPin size={14} color="var(--teal)" /> {item.location}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
