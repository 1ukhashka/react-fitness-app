import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/50 backdrop-blur-xl border-b border-white shadow-[0_4px_30px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-white/80 rounded-2xl flex items-center justify-center shadow-sm border border-white transform group-hover:scale-105 transition-transform">
              <span className="text-blue-500 font-black text-xl">F</span>
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-700 drop-shadow-sm">
              Фітнес<span className="text-blue-500">Трекер</span>
            </span>
          </Link>
          
          <div className="flex w-full md:w-auto overflow-x-auto gap-3 pb-2 md:pb-0 hide-scrollbar items-center">
            <Link 
              to="/" 
              className={`flex-1 md:flex-none text-center px-5 py-2.5 rounded-2xl text-sm font-bold transition-all border ${isActive('/') ? 'bg-white shadow-sm border-white text-blue-600' : 'border-transparent text-slate-500 hover:bg-white/40'}`}
            >
              Дашборд
            </Link>
            <Link 
              to="/workouts" 
              className={`flex-1 md:flex-none text-center px-5 py-2.5 rounded-2xl text-sm font-bold transition-all border ${isActive('/workouts') ? 'bg-white shadow-sm border-white text-blue-600' : 'border-transparent text-slate-500 hover:bg-white/40'}`}
            >
              Тренування
            </Link>
            <Link 
              to="/create-workout" 
              className="flex-1 md:flex-none text-center bg-blue-500/10 border border-blue-500/20 text-blue-600 px-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-blue-500 hover:text-white transition-all shadow-sm whitespace-nowrap"
            >
              + Додати
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}