import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Video, LogOut, Zap } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/trending', label: 'Trending', icon: TrendingUp },
  { path: '/videos', label: 'Videos', icon: Video },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('dusk_token');
    navigate('/login');
  };

  return (
    <nav className="fixed left-0 top-0 h-full w-72 bg-bg-secondary/80 backdrop-blur-xl border-r border-border flex flex-col py-8 px-5 z-50">
      {/* Logo */}
      <div className="mb-10 px-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-purple flex items-center justify-center shadow-lg shadow-accent/20">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight gradient-text">Dusk</h1>
            <p className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-medium">AI Ad Engine</p>
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <div className="flex flex-col gap-1.5 flex-1">
        {navItems.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 no-underline group ${
                isActive
                  ? 'bg-gradient-to-r from-accent/15 to-purple/10 text-white border border-accent/20'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-glass border border-transparent'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                isActive
                  ? 'bg-accent/20 text-accent'
                  : 'bg-transparent group-hover:bg-bg-glass'
              }`}>
                <Icon size={18} />
              </div>
              <span className="text-sm font-medium">{label}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent shadow-lg shadow-accent/50" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent my-4" />

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 border border-transparent hover:border-red-500/10 bg-transparent cursor-pointer"
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center">
          <LogOut size={18} />
        </div>
        <span className="text-sm font-medium">Sair</span>
      </button>
    </nav>
  );
}
