import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Images,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Ticket,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import {
  ActivityType,
  GalleryPhoto,
  PageId,
  SiteContent,
} from '../types/sebio';

const ADMIN_CREDENTIAL_HASH =
  '7dbf19bcefea5d921c9a037a854d2bac9860f27b2467c0546cfe4020dd37fe4c';
const GITHUB_TOKEN_KEY = 'vsebio_admin_gh_token';
const GITHUB_REPO_OWNER = 'luisin-py';
const GITHUB_REPO_NAME = 'site-vsebio';
const GITHUB_CONTENT_PATH = 'public/content.json';

type AdminTab =
  | 'geral'
  | 'cronograma'
  | 'inscricoes'
  | 'jornada'
  | 'anais'
  | 'comissao'
  | 'galeria'
  | 'publicar';

interface AdminPageProps {
  isAuthenticated: boolean;
  onAdminLogin: (username: string) => void;
  onAdminLogout: () => void;
  onNavigate: (page: PageId) => void;
}

// Pure-JS SHA-256 fallback (for non-secure HTTP LAN contexts where crypto.subtle is unavailable)
function sha256Fallback(ascii: string): string {
  const rightRotate = (value: number, amount: number) =>
    (value >>> amount) | (value << (32 - amount));
  const maxWord = Math.pow(2, 32);
  let result = '';
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;
  const hash: number[] = [];
  const k: number[] = [];
  let primeCounter = 0;
  const isComposite: Record<number, number> = {};

  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }

  let msg = ascii + '\x80';
  while ((msg.length % 64) - 56) msg += '\x00';
  for (let i = 0; i < msg.length; i++) {
    const j = msg.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

async function computeSha256(text: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return sha256Fallback(text);
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary);
}

export const AdminPage: React.FC<AdminPageProps> = ({
  isAuthenticated,
  onAdminLogin,
  onAdminLogout,
  onNavigate,
}) => {
  const { content, hasLocalEdits, saveLocalContent, resetLocalEdits } = useSiteContent();

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [checkingLogin, setCheckingLogin] = useState(false);

  // Editor state
  const [draft, setDraft] = useState<SiteContent>(content);
  const [activeTab, setActiveTab] = useState<AdminTab>('geral');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  // GitHub direct publish state
  const [ghToken, setGhToken] = useState<string>(() => {
    try {
      return localStorage.getItem(GITHUB_TOKEN_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [publishing, setPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = username.trim().toLowerCase();
    const pass = password;
    if (!user || !pass) {
      setLoginError('Informe o usuário e a senha de administrador.');
      return;
    }
    setCheckingLogin(true);
    setLoginError(null);
    try {
      const digest = await computeSha256(`${user}:${pass}`);
      if (digest === ADMIN_CREDENTIAL_HASH) {
        onAdminLogin(user);
        setPassword('');
      } else {
        setLoginError('Usuário ou senha incorretos. Tente novamente.');
      }
    } catch {
      setLoginError('Erro ao validar credenciais. Tente novamente.');
    } finally {
      setCheckingLogin(false);
    }
  };

  const handleSaveDraft = () => {
    saveLocalContent(draft);
    setSaveMessage('Alterações salvas e aplicadas ao site neste navegador!');
    setTimeout(() => setSaveMessage(null), 4000);
  };

  const handleDownloadJson = () => {
    saveLocalContent(draft);
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'content.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = async () => {
    saveLocalContent(draft);
    try {
      await navigator.clipboard.writeText(JSON.stringify(draft, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2500);
    } catch {
      // ignore
    }
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as SiteContent;
        if (parsed && parsed.eventInfo) {
          setDraft(parsed);
          saveLocalContent(parsed);
          setSaveMessage('Arquivo content.json importado e aplicado com sucesso!');
          setTimeout(() => setSaveMessage(null), 4000);
        }
      } catch {
        setPublishStatus({ type: 'error', text: 'Arquivo JSON inválido.' });
      }
    };
    reader.readAsText(file);
  };

  const handlePublishToGitHub = async () => {
    const token = ghToken.trim();
    if (!token) {
      setPublishStatus({
        type: 'error',
        text: 'Informe um Personal Access Token do GitHub com permissão de Contents no repositório site-vsebio.',
      });
      return;
    }

    setPublishing(true);
    setPublishStatus(null);
    saveLocalContent(draft);

    try {
      try {
        localStorage.setItem(GITHUB_TOKEN_KEY, token);
      } catch {
        // ignore
      }

      const apiUrl = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/contents/${GITHUB_CONTENT_PATH}`;
      const headers = {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      };

      // Get current SHA if file exists
      let sha: string | undefined;
      const getRes = await fetch(apiUrl, { headers });
      if (getRes.ok) {
        const existing = (await getRes.json()) as { sha?: string };
        sha = existing.sha;
      }

      const body = {
        message: 'content: atualização de textos e links via Painel Administrativo V SEBio',
        content: toBase64Utf8(JSON.stringify(draft, null, 2) + '\n'),
        branch: 'main',
        ...(sha ? { sha } : {}),
      };

      const putRes = await fetch(apiUrl, {
        method: 'PUT',
        headers,
        body: JSON.stringify(body),
      });

      if (!putRes.ok) {
        const errData = (await putRes.json().catch(() => ({}))) as { message?: string };
        throw new Error(errData.message || `Erro HTTP ${putRes.status}`);
      }

      setPublishStatus({
        type: 'success',
        text: 'Publicado com sucesso no GitHub! A Netlify atualizará o site online para todos os visitantes em cerca de 20 segundos.',
      });
    } catch (err) {
      setPublishStatus({
        type: 'error',
        text: `Não foi possível publicar automaticamente: ${err instanceof Error ? err.message : 'erro desconhecido'}. Você ainda pode baixar o content.json abaixo.`,
      });
    } finally {
      setPublishing(false);
    }
  };

  // --- LOGIN VIEW ---
  if (!isAuthenticated) {
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <span className="kicker">
              <Lock size={14} /> Acesso Restrito
            </span>
            <h1>Painel Administrativo — V SEBio</h1>
            <p>
              Área exclusiva da Comissão Organizadora para editar textos, datas, valores, programação e links oficiais do site.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ maxWidth: '480px' }}>
            <div className="card">
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <img
                  src="./images/logo-vsebio.png"
                  alt="V SEBio"
                  style={{ height: '54px', width: 'auto', marginBottom: '10px' }}
                />
                <h2 style={{ margin: '0 0 4px', fontSize: '1.3rem' }}>Entrar como Administrador</h2>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  Informe suas credenciais de gestão do portal.
                </p>
              </div>

              {loginError && (
                <div className="alert-box alert-plum" style={{ marginBottom: '16px', alignItems: 'center' }}>
                  <AlertCircle size={18} style={{ flexShrink: 0 }} />
                  <span>{loginError}</span>
                </div>
              )}

              <form onSubmit={handleLoginSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="admin-user">
                    Usuário
                  </label>
                  <input
                    id="admin-user"
                    type="text"
                    className="form-control"
                    placeholder="Nome de usuário"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="admin-pass">
                    Senha
                  </label>
                  <input
                    id="admin-pass"
                    type="password"
                    className="form-control"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={checkingLogin}
                >
                  <KeyRound size={16} /> {checkingLogin ? 'Verificando...' : 'Entrar no Painel'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </>
    );
  }

  // --- AUTHENTICATED EDITOR VIEW ---
  const TABS: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'geral', label: 'Textos & Links', icon: <Globe size={15} /> },
    { id: 'cronograma', label: 'Programação', icon: <Calendar size={15} /> },
    { id: 'inscricoes', label: 'Inscrições', icon: <Ticket size={15} /> },
    { id: 'jornada', label: 'Jornada & Templates', icon: <FileText size={15} /> },
    { id: 'anais', label: 'Anais', icon: <BookOpen size={15} /> },
    { id: 'comissao', label: 'Comissão', icon: <Users size={15} /> },
    { id: 'galeria', label: 'Galeria', icon: <Images size={15} /> },
    { id: 'publicar', label: 'Publicar Online', icon: <CloudUpload size={15} /> },
  ];

  return (
    <>
      <section className="page-hero" style={{ padding: '32px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <span className="kicker">
              <ShieldCheck size={14} /> Administrador conectado: anapriscila
            </span>
            <h1 style={{ marginBottom: '4px' }}>Painel de Edição — V SEBio</h1>
            <p style={{ fontSize: '0.94rem' }}>
              Edite textos, datas, valores, programação, comissão e links do site sem precisar mexer em código.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={handleSaveDraft}>
              <Save size={16} /> Salvar Alterações
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
              onClick={() => onNavigate('home')}
            >
              <ExternalLink size={15} /> Ver Site
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}
              onClick={onAdminLogout}
            >
              <LogOut size={15} /> Sair
            </button>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '32px' }}>
        <div className="container">
          {saveMessage && (
            <div className="alert-box alert-success" style={{ marginBottom: '20px', alignItems: 'center' }}>
              <CheckCircle2 size={18} />
              <span>{saveMessage}</span>
            </div>
          )}

          {hasLocalEdits && (
            <div
              className="alert-box alert-teal"
              style={{ marginBottom: '20px', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
            >
              <span>
                <strong>Rascunho ativo neste navegador:</strong> suas edições já aparecem ao navegar pelo site. Para publicar para todos os visitantes na Netlify, use a aba <strong>Publicar Online</strong>.
              </span>
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                onClick={() => setActiveTab('publicar')}
              >
                <CloudUpload size={14} /> Ir para Publicação
              </button>
            </div>
          )}

          {/* Admin Section Tabs */}
          <div className="tabs-row" style={{ marginBottom: '24px' }}>
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tab-pill plum ${activeTab === t.id ? 'active' : ''}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                onClick={() => setActiveTab(t.id)}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {/* TAB 1: TEXTOS & LINKS GERAIS */}
          {activeTab === 'geral' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="card">
                <h2 style={{ margin: '0 0 16px', fontSize: '1.2rem' }}>Textos Principais do Evento</h2>

                <div className="form-group">
                  <label className="form-label">Nome Curto (Sigla)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={draft.eventInfo.shortName}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, shortName: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Nome Completo do Simpósio</label>
                  <input
                    type="text"
                    className="form-control"
                    value={draft.eventInfo.fullName}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, fullName: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Datas / Realização (Card da Home)</label>
                  <input
                    type="text"
                    className="form-control"
                    value={draft.eventInfo.datesLabel}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, datesLabel: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Local do Evento</label>
                  <input
                    type="text"
                    className="form-control"
                    value={draft.eventInfo.location}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, location: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Faixa de Aviso (Topo de todas as páginas)</label>
                  <textarea
                    rows={2}
                    className="form-control"
                    value={draft.eventInfo.announcement}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, announcement: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Texto de Destaque (Hero da Home)</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    value={draft.eventInfo.heroLead}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, heroLead: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Sobre o Simpósio — Parágrafo 1</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    value={draft.eventInfo.aboutParagraph1}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, aboutParagraph1: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Sobre o Simpósio — Parágrafo 2</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    value={draft.eventInfo.aboutParagraph2}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, aboutParagraph2: e.target.value } })
                    }
                  />
                </div>
              </div>

              <div className="card">
                <h2 style={{ margin: '0 0 16px', fontSize: '1.2rem' }}>Links Oficiais &amp; Contato</h2>

                <div className="form-group">
                  <label className="form-label">E-mail de Contato Oficial</label>
                  <input
                    type="email"
                    className="form-control"
                    value={draft.eventInfo.contactEmail}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, contactEmail: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Link de Inscrições (SINSC FURG)</label>
                  <input
                    type="url"
                    className="form-control"
                    value={draft.eventInfo.sinscUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, sinscUrl: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Link Portal da FURG</label>
                  <input
                    type="url"
                    className="form-control"
                    value={draft.eventInfo.furgUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, furgUrl: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Link Página Facebook</label>
                  <input
                    type="url"
                    className="form-control"
                    value={draft.eventInfo.facebookUrl}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, facebookUrl: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Link Instagram (opcional)</label>
                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://www.instagram.com/..."
                    value={draft.eventInfo.instagramUrl ?? ''}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, instagramUrl: e.target.value } })
                    }
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Instituição</label>
                  <input
                    type="text"
                    className="form-control"
                    value={draft.eventInfo.institution}
                    onChange={(e) =>
                      setDraft({ ...draft, eventInfo: { ...draft.eventInfo, institution: e.target.value } })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROGRAMAÇÃO */}
          {activeTab === 'cronograma' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                  Atividades da Programação ({draft.scheduleItems.length})
                </h2>
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      scheduleItems: [
                        ...draft.scheduleItems,
                        {
                          id: `item-${Date.now()}`,
                          day: 1,
                          dayLabel: 'Dia 1 · Abertura & Bioprocessos',
                          time: '09:00 – 10:00',
                          title: 'Nova Atividade',
                          speaker: '',
                          location: 'Auditório Principal · CIDEC-Sul',
                          type: 'palestra',
                          description: 'Descrição da atividade.',
                        },
                      ],
                    })
                  }
                >
                  <Plus size={16} /> Adicionar Atividade
                </button>
              </div>

              {draft.scheduleItems.map((item, idx) => (
                <div key={item.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--plum)' }}>
                      #{idx + 1} — {item.title || 'Sem título'}
                    </strong>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '6px 10px', fontSize: '0.8rem', color: '#991b1b', borderColor: '#fecaca' }}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          scheduleItems: draft.scheduleItems.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      <Trash2 size={14} /> Remover
                    </button>
                  </div>

                  <div className="grid-3">
                    <div className="form-group">
                      <label className="form-label">Dia (número)</label>
                      <input
                        type="number"
                        min={1}
                        className="form-control"
                        value={item.day}
                        onChange={(e) => {
                          const next = [...draft.scheduleItems];
                          next[idx] = { ...item, day: Number(e.target.value) || 1 };
                          setDraft({ ...draft, scheduleItems: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Nome do Dia</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.dayLabel}
                        onChange={(e) => {
                          const next = [...draft.scheduleItems];
                          next[idx] = { ...item, dayLabel: e.target.value };
                          setDraft({ ...draft, scheduleItems: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Horário</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.time}
                        onChange={(e) => {
                          const next = [...draft.scheduleItems];
                          next[idx] = { ...item, time: e.target.value };
                          setDraft({ ...draft, scheduleItems: next });
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Título da Atividade</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...draft.scheduleItems];
                          next[idx] = { ...item, title: e.target.value };
                          setDraft({ ...draft, scheduleItems: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Tipo</label>
                      <select
                        className="form-control"
                        value={item.type}
                        onChange={(e) => {
                          const next = [...draft.scheduleItems];
                          next[idx] = { ...item, type: e.target.value as ActivityType };
                          setDraft({ ...draft, scheduleItems: next });
                        }}
                      >
                        <option value="abertura">Abertura &amp; Premiação</option>
                        <option value="palestra">Palestras</option>
                        <option value="mesa-redonda">Mesa-Redonda</option>
                        <option value="minicurso">Minicursos</option>
                        <option value="posteres">Jornada &amp; Pôsteres</option>
                        <option value="intervalo">Networking / Intervalo</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Palestrante / Responsável</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.speaker ?? ''}
                        onChange={(e) => {
                          const next = [...draft.scheduleItems];
                          next[idx] = { ...item, speaker: e.target.value };
                          setDraft({ ...draft, scheduleItems: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Local</label>
                      <input
                        type="text"
                        className="form-control"
                        value={item.location}
                        onChange={(e) => {
                          const next = [...draft.scheduleItems];
                          next[idx] = { ...item, location: e.target.value };
                          setDraft({ ...draft, scheduleItems: next });
                        }}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Descrição</label>
                    <textarea
                      rows={2}
                      className="form-control"
                      value={item.description}
                      onChange={(e) => {
                        const next = [...draft.scheduleItems];
                        next[idx] = { ...item, description: e.target.value };
                        setDraft({ ...draft, scheduleItems: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: INSCRIÇÕES */}
          {activeTab === 'inscricoes' && (
            <div className="grid-2">
              {draft.registrationTiers.map((tier, idx) => (
                <div key={idx} className="card">
                  <h3 style={{ margin: '0 0 14px', color: 'var(--plum)' }}>
                    Categoria #{idx + 1}: {tier.category}
                  </h3>
                  <div className="form-group">
                    <label className="form-label">Nome da Categoria</label>
                    <input
                      type="text"
                      className="form-control"
                      value={tier.category}
                      onChange={(e) => {
                        const next = [...draft.registrationTiers];
                        next[idx] = { ...tier, category: e.target.value };
                        setDraft({ ...draft, registrationTiers: next });
                      }}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Público-alvo</label>
                    <input
                      type="text"
                      className="form-control"
                      value={tier.audience}
                      onChange={(e) => {
                        const next = [...draft.registrationTiers];
                        next[idx] = { ...tier, audience: e.target.value };
                        setDraft({ ...draft, registrationTiers: next });
                      }}
                    />
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Valor 1º Lote</label>
                      <input
                        type="text"
                        className="form-control"
                        value={tier.lot1Price}
                        onChange={(e) => {
                          const next = [...draft.registrationTiers];
                          next[idx] = { ...tier, lot1Price: e.target.value };
                          setDraft({ ...draft, registrationTiers: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Valor 2º Lote</label>
                      <input
                        type="text"
                        className="form-control"
                        value={tier.lot2Price}
                        onChange={(e) => {
                          const next = [...draft.registrationTiers];
                          next[idx] = { ...tier, lot2Price: e.target.value };
                          setDraft({ ...draft, registrationTiers: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Benefícios (um por linha)</label>
                    <textarea
                      rows={5}
                      className="form-control"
                      value={tier.highlights.join('\n')}
                      onChange={(e) => {
                        const next = [...draft.registrationTiers];
                        next[idx] = {
                          ...tier,
                          highlights: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                        };
                        setDraft({ ...draft, registrationTiers: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 4: JORNADA CIENTÍFICA & TEMPLATES */}
          {activeTab === 'jornada' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                  Documentos, Normas e Links de Templates ({draft.submissionDocuments.length})
                </h2>
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      submissionDocuments: [
                        ...draft.submissionDocuments,
                        {
                          title: 'Novo Documento / Template',
                          description: 'Descrição do documento.',
                          format: 'PDF · Normas Oficiais',
                          url: 'https://',
                          category: 'template',
                        },
                      ],
                    })
                  }
                >
                  <Plus size={16} /> Adicionar Link / Documento
                </button>
              </div>

              {draft.submissionDocuments.map((doc, idx) => (
                <div key={idx} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--plum)' }}>{doc.title}</strong>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '6px 10px', fontSize: '0.8rem', color: '#991b1b', borderColor: '#fecaca' }}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          submissionDocuments: draft.submissionDocuments.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      <Trash2 size={14} /> Remover
                    </button>
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Título</label>
                      <input
                        type="text"
                        className="form-control"
                        value={doc.title}
                        onChange={(e) => {
                          const next = [...draft.submissionDocuments];
                          next[idx] = { ...doc, title: e.target.value };
                          setDraft({ ...draft, submissionDocuments: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Formato / Rótulo</label>
                      <input
                        type="text"
                        className="form-control"
                        value={doc.format}
                        onChange={(e) => {
                          const next = [...draft.submissionDocuments];
                          next[idx] = { ...doc, format: e.target.value };
                          setDraft({ ...draft, submissionDocuments: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">URL do Arquivo (Link de download)</label>
                    <input
                      type="url"
                      className="form-control"
                      value={doc.url}
                      onChange={(e) => {
                        const next = [...draft.submissionDocuments];
                        next[idx] = { ...doc, url: e.target.value };
                        setDraft({ ...draft, submissionDocuments: next });
                      }}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Descrição</label>
                    <textarea
                      rows={2}
                      className="form-control"
                      value={doc.description}
                      onChange={(e) => {
                        const next = [...draft.submissionDocuments];
                        next[idx] = { ...doc, description: e.target.value };
                        setDraft({ ...draft, submissionDocuments: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: ANAIS */}
          {activeTab === 'anais' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                  Volumes dos Anais ({draft.proceedingsVolumes.length})
                </h2>
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      proceedingsVolumes: [
                        {
                          edition: 'V SEBio',
                          year: new Date().getFullYear(),
                          title: 'Novo Volume de Anais',
                          isbn: '',
                          status: 'disponivel',
                          downloadUrl: 'https://',
                          summary: 'Resumo do volume.',
                        },
                        ...draft.proceedingsVolumes,
                      ],
                    })
                  }
                >
                  <Plus size={16} /> Adicionar Volume
                </button>
              </div>

              {draft.proceedingsVolumes.map((vol, idx) => (
                <div key={idx} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--plum)' }}>{vol.edition} — {vol.title}</strong>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '6px 10px', fontSize: '0.8rem', color: '#991b1b', borderColor: '#fecaca' }}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          proceedingsVolumes: draft.proceedingsVolumes.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      <Trash2 size={14} /> Remover
                    </button>
                  </div>
                  <div className="grid-3">
                    <div className="form-group">
                      <label className="form-label">Edição</label>
                      <input
                        type="text"
                        className="form-control"
                        value={vol.edition}
                        onChange={(e) => {
                          const next = [...draft.proceedingsVolumes];
                          next[idx] = { ...vol, edition: e.target.value };
                          setDraft({ ...draft, proceedingsVolumes: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Ano</label>
                      <input
                        type="number"
                        className="form-control"
                        value={vol.year}
                        onChange={(e) => {
                          const next = [...draft.proceedingsVolumes];
                          next[idx] = { ...vol, year: Number(e.target.value) || 2026 };
                          setDraft({ ...draft, proceedingsVolumes: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Status</label>
                      <select
                        className="form-control"
                        value={vol.status}
                        onChange={(e) => {
                          const next = [...draft.proceedingsVolumes];
                          next[idx] = { ...vol, status: e.target.value as 'disponivel' | 'em-breve' };
                          setDraft({ ...draft, proceedingsVolumes: next });
                        }}
                      >
                        <option value="disponivel">Disponível</option>
                        <option value="em-breve">Em breve</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Título</label>
                      <input
                        type="text"
                        className="form-control"
                        value={vol.title}
                        onChange={(e) => {
                          const next = [...draft.proceedingsVolumes];
                          next[idx] = { ...vol, title: e.target.value };
                          setDraft({ ...draft, proceedingsVolumes: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">ISBN</label>
                      <input
                        type="text"
                        className="form-control"
                        value={vol.isbn ?? ''}
                        onChange={(e) => {
                          const next = [...draft.proceedingsVolumes];
                          next[idx] = { ...vol, isbn: e.target.value };
                          setDraft({ ...draft, proceedingsVolumes: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Link do PDF (opcional)</label>
                    <input
                      type="url"
                      className="form-control"
                      placeholder="https://..."
                      value={vol.downloadUrl ?? ''}
                      onChange={(e) => {
                        const next = [...draft.proceedingsVolumes];
                        next[idx] = { ...vol, downloadUrl: e.target.value || undefined };
                        setDraft({ ...draft, proceedingsVolumes: next });
                      }}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Resumo</label>
                    <textarea
                      rows={2}
                      className="form-control"
                      value={vol.summary}
                      onChange={(e) => {
                        const next = [...draft.proceedingsVolumes];
                        next[idx] = { ...vol, summary: e.target.value };
                        setDraft({ ...draft, proceedingsVolumes: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: COMISSÃO */}
          {activeTab === 'comissao' && (
            <div className="grid-2">
              {draft.committeeGroups.map((group, idx) => (
                <div key={group.id} className="card">
                  <div className="form-group">
                    <label className="form-label">Nome do Grupo</label>
                    <input
                      type="text"
                      className="form-control"
                      value={group.label}
                      onChange={(e) => {
                        const next = [...draft.committeeGroups];
                        next[idx] = { ...group, label: e.target.value };
                        setDraft({ ...draft, committeeGroups: next });
                      }}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Descrição</label>
                    <input
                      type="text"
                      className="form-control"
                      value={group.description}
                      onChange={(e) => {
                        const next = [...draft.committeeGroups];
                        next[idx] = { ...group, description: e.target.value };
                        setDraft({ ...draft, committeeGroups: next });
                      }}
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Integrantes (um nome por linha)</label>
                    <textarea
                      rows={8}
                      className="form-control"
                      value={group.members.join('\n')}
                      onChange={(e) => {
                        const next = [...draft.committeeGroups];
                        next[idx] = {
                          ...group,
                          members: e.target.value.split('\n').filter((m) => m.trim() !== ''),
                        };
                        setDraft({ ...draft, committeeGroups: next });
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 7: GALERIA */}
          {activeTab === 'galeria' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
                  Fotos da Galeria ({draft.galleryPhotos.length})
                </h2>
                <button
                  type="button"
                  className="btn btn-teal"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      galleryPhotos: [
                        {
                          id: `foto-${Date.now()}`,
                          edition: 'V SEBio',
                          title: 'Nova Foto do V SEBio',
                          caption: 'Descrição da fotografia.',
                          src: 'https://',
                          year: new Date().getFullYear(),
                        },
                        ...draft.galleryPhotos,
                      ],
                    })
                  }
                >
                  <Plus size={16} /> Adicionar Foto (por URL)
                </button>
              </div>

              {draft.galleryPhotos.map((photo, idx) => (
                <div key={photo.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <strong style={{ color: 'var(--plum)' }}>{photo.title}</strong>
                    <button
                      type="button"
                      className="btn btn-outline"
                      style={{ padding: '6px 10px', fontSize: '0.8rem', color: '#991b1b', borderColor: '#fecaca' }}
                      onClick={() =>
                        setDraft({
                          ...draft,
                          galleryPhotos: draft.galleryPhotos.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      <Trash2 size={14} /> Remover
                    </button>
                  </div>
                  <div className="grid-3">
                    <div className="form-group">
                      <label className="form-label">Título</label>
                      <input
                        type="text"
                        className="form-control"
                        value={photo.title}
                        onChange={(e) => {
                          const next = [...draft.galleryPhotos];
                          next[idx] = { ...photo, title: e.target.value };
                          setDraft({ ...draft, galleryPhotos: next });
                        }}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Edição</label>
                      <select
                        className="form-control"
                        value={photo.edition}
                        onChange={(e) => {
                          const next = [...draft.galleryPhotos];
                          next[idx] = { ...photo, edition: e.target.value as GalleryPhoto['edition'] };
                          setDraft({ ...draft, galleryPhotos: next });
                        }}
                      >
                        <option value="V SEBio">V SEBio</option>
                        <option value="III SEBio">III SEBio</option>
                        <option value="I SEBio">I SEBio</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Ano</label>
                      <input
                        type="number"
                        className="form-control"
                        value={photo.year}
                        onChange={(e) => {
                          const next = [...draft.galleryPhotos];
                          next[idx] = { ...photo, year: Number(e.target.value) || 2026 };
                          setDraft({ ...draft, galleryPhotos: next });
                        }}
                      />
                    </div>
                  </div>
                  <div className="grid-2">
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">URL / Caminho da Imagem</label>
                      <input
                        type="text"
                        className="form-control"
                        value={photo.src}
                        onChange={(e) => {
                          const next = [...draft.galleryPhotos];
                          next[idx] = { ...photo, src: e.target.value };
                          setDraft({ ...draft, galleryPhotos: next });
                        }}
                      />
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label">Legenda</label>
                      <input
                        type="text"
                        className="form-control"
                        value={photo.caption}
                        onChange={(e) => {
                          const next = [...draft.galleryPhotos];
                          next[idx] = { ...photo, caption: e.target.value };
                          setDraft({ ...draft, galleryPhotos: next });
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 8: PUBLICAR ONLINE (NETLIFY / GITHUB) */}
          {activeTab === 'publicar' && (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              <div className="card">
                <h2 style={{ margin: '0 0 8px', fontSize: '1.2rem' }}>
                  Publicar direto para todos os visitantes (GitHub → Netlify)
                </h2>
                <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Ao clicar em <strong>Salvar Alterações</strong>, as mudanças ficam salvas imediatamente neste navegador.
                  Para atualizar o site online para <strong>todo mundo</strong> em 1 clique, informe um token do repositório{' '}
                  <code>{GITHUB_REPO_OWNER}/{GITHUB_REPO_NAME}</code> (permissão <em>Contents: Read &amp; Write</em>) e publique:
                </p>

                {publishStatus && (
                  <div
                    className={`alert-box ${publishStatus.type === 'success' ? 'alert-success' : 'alert-plum'}`}
                    style={{ marginBottom: '16px' }}
                  >
                    {publishStatus.text}
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="gh-token">
                    Token GitHub (armazenado apenas localmente neste navegador)
                  </label>
                  <input
                    id="gh-token"
                    type="password"
                    className="form-control"
                    placeholder="github_pat_..."
                    value={ghToken}
                    onChange={(e) => setGhToken(e.target.value)}
                  />
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={publishing}
                  onClick={handlePublishToGitHub}
                >
                  <CloudUpload size={16} />
                  {publishing ? 'Publicando no GitHub...' : 'Publicar Alterações no Site Online'}
                </button>
              </div>

              <div className="card">
                <h2 style={{ margin: '0 0 8px', fontSize: '1.2rem' }}>
                  Backup, Exportação e Restauração
                </h2>
                <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Você também pode baixar o arquivo <code>content.json</code> atualizado e enviá-lo para o repositório em{' '}
                  <code>public/content.json</code>, ou importar um backup salvo anteriormente.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '18px' }}>
                  <button type="button" className="btn btn-teal" onClick={handleDownloadJson}>
                    <Download size={15} /> Baixar content.json
                  </button>
                  <button type="button" className="btn btn-outline" onClick={handleCopyJson}>
                    <Copy size={15} /> {copiedJson ? 'JSON Copiado!' : 'Copiar JSON'}
                  </button>
                  <label className="btn btn-outline" style={{ cursor: 'pointer' }}>
                    <Upload size={15} /> Importar JSON
                    <input type="file" accept="application/json" style={{ display: 'none' }} onChange={handleImportJson} />
                  </label>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '16px 0' }} />

                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    resetLocalEdits();
                    setSaveMessage('Rascunho local descartado. Exibindo conteúdo publicado atualmente.');
                    setTimeout(() => setSaveMessage(null), 4000);
                  }}
                >
                  <RotateCcw size={15} /> Descartar alterações locais
                </button>
              </div>
            </div>
          )}

          {/* Sticky bottom save bar */}
          <div
            className="card"
            style={{
              marginTop: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              background: 'var(--surface-muted)',
            }}
          >
            <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Lembre-se de clicar em <strong>Salvar Alterações</strong> após editar qualquer campo.
            </span>
            <button type="button" className="btn btn-primary" onClick={handleSaveDraft}>
              <Save size={16} /> Salvar Alterações
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
