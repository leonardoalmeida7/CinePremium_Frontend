/**
 * services/api.js
 * ---------------------------------------------------------------------------
 * Cliente HTTP unico para todo o frontend. Centraliza:
 *  - a base URL da API ("/api", resolvida via proxy do Vite em dev)
 *    ou a URL de produção em VITE_API_URL.
 *  - o anexo automatico do token JWT (Authorization: Bearer ...) quando
 *    existir um usuario logado (lido do localStorage)
 *  - o tratamento padrao de erros (lanca uma Error com a mensagem vinda do
 *    backend, para os componentes exibirem no formulario)
 * ---------------------------------------------------------------------------
 */

function getBaseUrl() {
  const apiUrl = import.meta.env.VITE_API_URL;
  if (!apiUrl) return '/api';
  const normalized = apiUrl.replace(/\/+$|^\s+|\s+$/g, '');
  return normalized.endsWith('/api') ? normalized : `${normalized}/api`;
}

const BASE_URL = getBaseUrl();

function getToken() {
  return localStorage.getItem('cineplatform_token');
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Ocorreu um erro inesperado.');
  }
  return data;
}

// ------------------------------- Auth -------------------------------
export const authApi = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: () => request('/auth/me', { auth: true }),
};

// ------------------------------ Movies ------------------------------
export const moviesApi = {
  home: () => request('/movies/home'),
  search: (q, page = 1, type) => {
    const qs = new URLSearchParams({ q, page });
    if (type) qs.set('type', type);
    return request(`/movies/search?${qs.toString()}`);
  },
  details: (imdbId) => request(`/movies/${imdbId}`),
};

// ----------------------------- Favorites -----------------------------
export const favoritesApi = {
  list: () => request('/favorites', { auth: true }),
  add: (movie) => request('/favorites', { method: 'POST', body: movie, auth: true }),
  remove: (imdbId) => request(`/favorites/${imdbId}`, { method: 'DELETE', auth: true }),
};

export { getToken };
