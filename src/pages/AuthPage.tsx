import React, { useState } from 'react';
import { CheckCircle2, KeyRound, LogIn, LogOut, ShieldCheck, UserCheck } from 'lucide-react';
import { AuthSession } from '../types/sebio';

interface AuthPageProps {
  session: AuthSession | null;
  onLogin: (session: AuthSession) => void;
  onLogout: () => void;
}

type AuthMode = 'login' | 'reset-password' | 'remind-user';

export const AuthPage: React.FC<AuthPageProps> = ({ session, onLogin, onLogout }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Preencha o Nome de Usuário e a Senha.');
      return;
    }
    setError(null);
    const isOrganizer = username.trim().toLowerCase().includes('admin') || username.trim().toLowerCase().includes('sebio');
    onLogin({
      username: username.trim(),
      name: username.trim(),
      role: isOrganizer ? 'Comissão Organizadora' : 'Participante',
      remember,
      loggedAt: new Date().toLocaleString('pt-BR'),
    });
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryEmail.trim() || !recoveryEmail.includes('@')) {
      setError('Informe um e-mail cadastrado válido.');
      return;
    }
    setError(null);
    setFeedback(
      mode === 'reset-password'
        ? `Instruções de redefinição de senha enviadas para ${recoveryEmail} (modo demonstração front-end; integre ao backend/Supabase quando publicado).`
        : `Lembrete de nome de usuário enviado para ${recoveryEmail}.`
    );
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="kicker"><ShieldCheck size={14} /> Área Restrita</span>
          <h1>Logon / Logoff — V SEBio</h1>
          <p>
            Acesso para participantes, avaliadores do Comitê Científico e integrantes da Comissão Organizadora.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '560px' }}>
          {session ? (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <UserCheck size={28} color="var(--teal)" />
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Sessão ativa: {session.name}</h2>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Perfil: <strong>{session.role}</strong> · Acesso em {session.loggedAt}
                  </span>
                </div>
              </div>

              <div className="alert-box alert-teal" style={{ marginBottom: '20px' }}>
                <span>
                  Você está autenticado na área do portal <strong>V SEBio</strong>. A arquitetura em TypeScript está
                  pronta para conexão com autenticação oficial da FURG, SINSC ou Supabase.
                </span>
              </div>

              <button type="button" className="btn btn-primary" onClick={onLogout}>
                <LogOut size={16} /> Encerrar Sessão (Logoff)
              </button>
            </div>
          ) : (
            <div className="card">
              {mode === 'login' ? (
                <>
                  <h2 style={{ margin: '0 0 6px', fontSize: '1.3rem' }}>Acessar Portal</h2>
                  <p style={{ margin: '0 0 20px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    Entre com seu nome de usuário e senha cadastrados.
                  </p>

                  {error && (
                    <div className="alert-box alert-plum" style={{ marginBottom: '16px' }}>
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleLoginSubmit} noValidate>
                    <div className="form-group">
                      <label className="form-label" htmlFor="auth-user">Nome de Usuário *</label>
                      <input
                        id="auth-user"
                        type="text"
                        className="form-control"
                        placeholder="Digite seu usuário"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="auth-pass">Senha *</label>
                      <input
                        id="auth-pass"
                        type="password"
                        className="form-control"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input
                        id="auth-remember"
                        type="checkbox"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                      />
                      <label htmlFor="auth-remember" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                        Lembrar-me neste navegador
                      </label>
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      <LogIn size={16} /> Acessar
                    </button>
                  </form>

                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginTop: '18px', fontSize: '0.84rem' }}>
                    <button
                      type="button"
                      onClick={() => { setMode('reset-password'); setError(null); setFeedback(null); }}
                      style={{ background: 'none', border: 'none', color: 'var(--plum)', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                    >
                      Esqueceu sua senha?
                    </button>
                    <button
                      type="button"
                      onClick={() => { setMode('remind-user'); setError(null); setFeedback(null); }}
                      style={{ background: 'none', border: 'none', color: 'var(--teal)', fontWeight: 600, cursor: 'pointer', padding: 0 }}
                    >
                      Esqueceu seu usuário?
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h2 style={{ margin: '0 0 6px', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <KeyRound size={20} color="var(--plum)" />
                    {mode === 'reset-password' ? 'Recuperar Senha' : 'Lembrar Nome de Usuário'}
                  </h2>
                  <p style={{ margin: '0 0 18px', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                    Informe o e-mail vinculado à sua conta para receber as instruções.
                  </p>

                  {error && <div className="alert-box alert-plum" style={{ marginBottom: '14px' }}>{error}</div>}
                  {feedback && (
                    <div className="alert-box alert-success" style={{ marginBottom: '14px' }}>
                      <CheckCircle2 size={18} style={{ flexShrink: 0 }} /> <span>{feedback}</span>
                    </div>
                  )}

                  <form onSubmit={handleRecoverySubmit} noValidate>
                    <div className="form-group">
                      <label className="form-label" htmlFor="rec-email">E-mail cadastrado *</label>
                      <input
                        id="rec-email"
                        type="email"
                        className="form-control"
                        placeholder="voce@furg.br"
                        value={recoveryEmail}
                        onChange={(e) => setRecoveryEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      <button type="submit" className="btn btn-primary">Enviar Solicitação</button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => { setMode('login'); setError(null); setFeedback(null); }}
                      >
                        Voltar ao Login
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
