import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const { content } = useSiteContent();
  const { eventInfo } = content;
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Informe um endereço de e-mail válido.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${eventInfo.contactEmail}?subject=${encodeURIComponent(
    `[V SEBio] ${form.subject || 'Contato pelo Site'}`
  )}&body=${encodeURIComponent(
    `Nome: ${form.name}\nE-mail: ${form.email}\n\nMensagem:\n${form.message}`
  )}`;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><Mail size={14} /> Fale Conosco</span>
          <h1>Contato — Organização V SEBio</h1>
          <p>
            Envie suas dúvidas sobre inscrições, submissão de trabalhos, programação ou patrocínios diretamente
            para a Comissão Organizadora na FURG.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <h2 style={{ margin: '0 0 6px', fontSize: '1.25rem' }}>Formulário de Contato</h2>
            <p style={{ margin: '0 0 20px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Campos marcados com <strong style={{ color: 'var(--plum)' }}>*</strong> são obrigatórios.
            </p>

            {submitted ? (
              <div className="alert-box alert-success" style={{ flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                  <CheckCircle2 size={18} /> Mensagem validada com sucesso!
                </div>
                <p style={{ margin: 0 }}>
                  Obrigado, <strong>{form.name}</strong>! Sua mensagem sobre &ldquo;{form.subject}&rdquo; está pronta para envio.
                  Clique abaixo para abrir seu cliente de e-mail já preenchido ou enviar uma nova mensagem.
                </p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
                  <a href={mailtoHref} className="btn btn-primary">
                    <Send size={15} /> Abrir no E-mail ({eventInfo.contactEmail})
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                  >
                    Nova Mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {error && (
                  <div className="alert-box alert-plum" style={{ marginBottom: '16px' }}>
                    {error}
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Nome *</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-control"
                    placeholder="Seu nome completo"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">E-mail *</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-control"
                    placeholder="voce@exemplo.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">Assunto *</label>
                  <input
                    id="contact-subject"
                    type="text"
                    className="form-control"
                    placeholder="Ex.: Dúvida sobre Resumo Expandido / Inscrição SINSC"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">Mensagem *</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    className="form-control"
                    placeholder="Escreva sua mensagem..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary">
                  <Send size={15} /> Enviar E-mail
                </button>
              </form>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="card">
              <h3 style={{ margin: '0 0 12px', fontSize: '1.1rem' }}>Informações Institucionais</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="var(--teal)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <strong style={{ color: 'var(--petrol-dark)' }}>Universidade Federal do Rio Grande (FURG)</strong><br />
                    Campus Carreiros — Av. Itália, km 8, Rio Grande — RS, Brasil<br />
                    Escola de Química e Alimentos (EQA) · Engenharia Bioquímica
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <Mail size={18} color="var(--plum)" />
                  <a href={`mailto:${eventInfo.contactEmail}`} style={{ fontWeight: 600, color: 'var(--petrol)' }}>
                    {eventInfo.contactEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="card" style={{ background: 'var(--surface-muted)' }}>
              <h3 style={{ margin: '0 0 10px', fontSize: '1.05rem' }}>Canais Oficiais</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a href={eventInfo.sinscUrl} target="_blank" rel="noopener noreferrer" className="btn btn-teal">
                  Sistema de Inscrições (SINSC FURG) <ExternalLink size={14} />
                </a>
                <a href={eventInfo.furgUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Portal Oficial da FURG <ExternalLink size={14} />
                </a>
                <a href={eventInfo.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                  Página SEBio no Facebook <ExternalLink size={14} />
                </a>
                {eventInfo.instagramUrl && (
                  <a href={eventInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    Instagram Oficial <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
