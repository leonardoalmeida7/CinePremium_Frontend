/**
 * components/AuthModal.jsx
 * ---------------------------------------------------------------------------
 * Modal global de Login/Cadastro. E aberto de duas formas:
 *  1) O usuario clica em "Entrar" na Navbar;
 *  2) Um visitante NAO logado tenta interagir com algo que exige conta
 *     (ex: clicar em "Adicionar aos Favoritos").
 *
 * Mantemos os dois formularios (login/cadastro) no mesmo componente,
 * alternando com uma aba, para evitar navegacao de pagina e manter o
 * usuario no contexto onde ele estava (ex: na pagina do filme).
 * ---------------------------------------------------------------------------
 */
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal() {
  const { authModalOpen, closeAuthModal, login, register, loading, error } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  if (!authModalOpen) return null;

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (mode === 'login') {
      await login(form.email, form.password);
    } else {
      await register(form.username, form.email, form.password);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-md bg-brand-surface border border-white/10 rounded-xl p-8">
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl leading-none"
          aria-label="Fechar"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-1">
          {mode === 'login' ? 'Entrar' : 'Criar conta'}
        </h2>
        <p className="text-sm text-gray-400 mb-6">
          {mode === 'login'
            ? 'Acesse sua biblioteca premium.'
            : 'Cadastre-se para favoritar titulos e montar sua lista.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm mb-1">Nome de usuario</label>
              <input
                required
                type="text"
                value={form.username}
                onChange={(e) => updateField('username', e.target.value)}
                className="w-full bg-black/40 border border-white/20 rounded-md px-3 py-2 focus:outline-none focus:border-brand-red"
              />
            </div>
          )}

          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="name@example.com"
              className="w-full bg-black/40 border border-white/20 rounded-md px-3 py-2 focus:outline-none focus:border-brand-red"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Senha</label>
            <input
              required
              type="password"
              minLength={6}
              value={form.password}
              onChange={(e) => updateField('password', e.target.value)}
              className="w-full bg-black/40 border border-white/20 rounded-md px-3 py-2 focus:outline-none focus:border-brand-red"
            />
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-red hover:bg-brand-redDark transition py-2.5 rounded-md font-semibold disabled:opacity-60"
          >
            {loading ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Cadastrar'}
          </button>
        </form>

        <p className="text-sm text-gray-400 mt-5 text-center">
          {mode === 'login' ? (
            <>Novo no CinePremium?{' '}
              <button className="text-white font-semibold" onClick={() => setMode('register')}>
                Cadastre-se
              </button>
            </>
          ) : (
            <>Ja tem uma conta?{' '}
              <button className="text-white font-semibold" onClick={() => setMode('login')}>
                Entrar
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
