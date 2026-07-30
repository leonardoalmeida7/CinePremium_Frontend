/**
 * App.jsx
 * ---------------------------------------------------------------------------
 * Componente raiz: define o layout (Navbar + AuthModal sempre visiveis) e as
 * rotas da SPA usando react-router-dom.
 * ---------------------------------------------------------------------------
 */
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Search from './pages/Search';
import MovieDetails from './pages/MovieDetails';
import MyList from './pages/MyList';

export default function App() {
  return (
    <>
      <Navbar />
      <AuthModal />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/busca" element={<Search />} />
          <Route path="/titulo/:id" element={<MovieDetails />} />
          <Route
            path="/minha-lista"
            element={
              <ProtectedRoute>
                <MyList />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </>
  );
}
