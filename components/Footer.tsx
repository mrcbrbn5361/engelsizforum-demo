import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] py-8 px-4 md:px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
            <span className="material-symbols-outlined text-primary">accessibility_new</span>
            <span>Engelsiz Forum</span>
          </div>
          <p className="text-sm text-slate-500 max-w-sm">Herkes için erişilebilir, kapsayıcı ve destekleyici bir topluluk platformu. © 2024</p>
        </div>
        <div className="flex gap-6 flex-wrap justify-center">
          <Link to="/about" className="text-sm text-slate-500 hover:text-primary transition-colors">Kullanım Şartları</Link>
          <Link to="/about" className="text-sm text-slate-500 hover:text-primary transition-colors">Gizlilik Politikası</Link>
          <Link to="/about" className="text-sm text-slate-500 hover:text-primary transition-colors">Erişilebilirlik Bildirimi</Link>
          <Link to="/contact" className="text-sm text-slate-500 hover:text-primary transition-colors">İletişim</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;