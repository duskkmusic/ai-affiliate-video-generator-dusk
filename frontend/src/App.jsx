import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import TrendingFeed from './pages/TrendingFeed';
import VideosReady from './pages/VideosReady';
import Login from './pages/Login';

function ProtectedLayout() {
  const token = localStorage.getItem('dusk_token');
  if (!token) return <Navigate to="/login" replace />;

  return (
    <div className="flex min-h-screen">
      <Navbar />
      <main className="ml-72 flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/trending" element={<TrendingFeed />} />
          <Route path="/videos" element={<VideosReady />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
