import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, Sparkles } from 'lucide-react';
import { login, register } from '../services/api';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        await register(email, username, password);
      }
      const res = await login(username, password);
      localStorage.setItem('dusk_token', res.data.access_token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao autenticar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

      <div className="w-full max-w-md p-6 relative z-10 animate-fade-in-up">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-purple mb-5 animate-pulse-glow">
            <Zap size={28} className="text-white" />
          </div>
          <h1 className="text-5xl font-black tracking-tight mb-3">
            <span className="gradient-text">Dusk</span>
          </h1>
          <p className="text-text-secondary text-sm flex items-center justify-center gap-2">
            <Sparkles size={14} className="text-purple" />
            Anuncios automaticos com inteligencia artificial
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="glass p-8 animate-fade-in-up stagger-2">
          <h2 className="text-xl font-bold mb-1">
            {isRegister ? 'Criar sua conta' : 'Bem-vindo de volta'}
          </h2>
          <p className="text-text-secondary text-sm mb-6">
            {isRegister ? 'Comece a gerar anuncios agora' : 'Entre para continuar'}
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3.5 rounded-xl mb-5 animate-fade-in">
              {error}
            </div>
          )}

          {isRegister && (
            <div className="mb-4">
              <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required={isRegister}
                className="input-glass"
                placeholder="seu@email.com"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="input-glass"
              placeholder="seu_usuario"
            />
          </div>

          <div className="mb-7">
            <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wider">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input-glass"
              placeholder="********"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>{loading ? 'Entrando...' : isRegister ? 'Criar Conta' : 'Entrar'}</span>
            {!loading && <ArrowRight size={16} />}
          </button>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-text-muted text-xs">ou</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <button
            type="button"
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            className="btn-ghost w-full py-3 text-sm"
          >
            {isRegister ? 'Ja tenho uma conta' : 'Criar uma conta nova'}
          </button>
        </form>
      </div>
    </div>
  );
}
