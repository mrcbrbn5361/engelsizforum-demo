import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const navigate = useNavigate();

  // Mock checking login state from localStorage (simplified)
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/search');
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-[#233648] bg-white/95 dark:bg-[#111a22]/95 backdrop-blur-md px-4 py-3 lg:px-10 shadow-sm w-full">
      <div className="flex items-center gap-4 lg:gap-8">
        <Link to="/" className="flex items-center gap-3 text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded-lg p-1">
          <div className="size-8 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-4xl">accessibility_new</span>
          </div>
          <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight hidden md:block">Engelsiz Forum</h2>
        </Link>
        
        <form onSubmit={handleSearch} className="hidden md:flex flex-col min-w-40 h-10 w-64 lg:w-96">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full group focus-within:ring-2 focus-within:ring-primary transition-all">
            <div className="text-slate-400 dark:text-[#92adc9] flex border border-r-0 border-slate-200 dark:border-none bg-slate-100 dark:bg-[#233648] items-center justify-center pl-3 rounded-l-lg transition-colors group-focus-within:bg-white dark:group-focus-within:bg-[#1a2632] group-focus-within:border-primary">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border border-l-0 border-slate-200 dark:border-none bg-slate-100 dark:bg-[#233648] h-full placeholder:text-slate-400 dark:placeholder:text-[#92adc9] px-3 text-sm font-normal leading-normal transition-colors group-focus-within:bg-white dark:group-focus-within:bg-[#1a2632] group-focus-within:border-primary" 
              placeholder="Konularda ara..." 
            />
          </div>
        </form>
      </div>

      <div className="flex items-center gap-4 lg:gap-8">
        <nav className="hidden lg:flex items-center gap-6">
          <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors">Ana Sayfa</Link>
          <Link to="/categories" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors">Forumlar</Link>
          <Link to="/announcements" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors">Duyurular</Link>
          <Link to="/contact" className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors">İletişim</Link>
        </nav>
        
        <div className="flex gap-3 items-center">
            {isAuthenticated ? (
                <>
                    <Link to="/settings" className="p-2 text-slate-600 dark:text-[#92adc9] hover:text-primary dark:hover:text-white transition-colors" title="Ayarlar">
                        <span className="material-symbols-outlined">settings</span>
                    </Link>
                    <Link to="/profile" className="flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full bg-slate-100 dark:bg-[#233648] hover:bg-slate-200 dark:hover:bg-[#2d4052] transition-colors border border-transparent hover:border-slate-300 dark:hover:border-slate-600">
                        <div className="size-7 rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=ali")'}}></div>
                        <span className="text-sm font-bold text-slate-800 dark:text-white hidden sm:block">Ali Y.</span>
                    </Link>
                </>
            ) : (
                <div className="flex gap-3">
                    <Link to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-transparent border border-primary text-primary hover:bg-primary/10 text-sm font-bold transition-colors">
                        <span className="truncate">Giriş Yap</span>
                    </Link>
                    <Link to="/register" className="hidden sm:flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-primary text-white hover:bg-blue-600 text-sm font-bold shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40">
                        <span className="truncate">Kayıt Ol</span>
                    </Link>
                </div>
            )}
             
             {/* Mobile Menu Toggle */}
             <button className="lg:hidden p-2 text-slate-600 dark:text-slate-300">
                <span className="material-symbols-outlined">menu</span>
             </button>
        </div>
      </div>
    </header>
  );
};

export default Header;