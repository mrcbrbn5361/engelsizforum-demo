import React from 'react';
import { Link } from 'react-router-dom';

const TopicList: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 p-4 md:px-10 py-6">
      <div className="flex-1 flex flex-col gap-6">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-2 text-sm">
          <Link to="/" className="text-slate-500 dark:text-[#92adc9] hover:text-slate-900 dark:hover:text-white transition-colors">Ana Sayfa</Link>
          <span className="text-slate-500 dark:text-[#92adc9] material-symbols-outlined !text-[16px]">chevron_right</span>
          <Link to="/categories" className="text-slate-500 dark:text-[#92adc9] hover:text-slate-900 dark:hover:text-white transition-colors">Kategoriler</Link>
          <span className="text-slate-500 dark:text-[#92adc9] material-symbols-outlined !text-[16px]">chevron_right</span>
          <span className="text-slate-900 dark:text-white font-medium">Günlük Yaşam & Erişilebilirlik</span>
        </nav>
        
        {/* Heading */}
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Günlük Yaşam & Erişilebilirlik</h1>
          <p className="text-slate-500 dark:text-[#92adc9] text-base md:text-lg leading-relaxed max-w-3xl">
            Günlük yaşamda karşılaşılan engeller, erişilebilirlik çözümleri, yardımcı teknolojiler ve yaşamı kolaylaştıran stratejiler üzerine tartışmalar.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-[#233648] pb-6">
          <div className="flex flex-wrap gap-2">
            <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-slate-100 dark:bg-surface-dark hover:bg-slate-200 dark:hover:bg-[#233648] text-slate-900 dark:text-white text-sm font-medium transition-colors group">
              <span>En Yeni</span>
              <span className="material-symbols-outlined !text-[18px]">arrow_drop_down</span>
            </button>
            <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-slate-100 dark:bg-surface-dark hover:bg-slate-200 dark:hover:bg-[#233648] text-slate-900 dark:text-white text-sm font-medium transition-colors group">
              <span>Popüler</span>
              <span className="material-symbols-outlined !text-[18px]">arrow_drop_down</span>
            </button>
            <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-slate-100 dark:bg-surface-dark hover:bg-slate-200 dark:hover:bg-[#233648] text-slate-900 dark:text-white text-sm font-medium transition-colors">
              <span>Cevapsız</span>
            </button>
             <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-primary/10 text-primary text-sm font-medium transition-colors border border-primary/20">
                <span>#EkranOkuyucu</span>
                <span className="material-symbols-outlined !text-[18px]">close</span>
            </button>
          </div>
          <Link to="/new-topic" className="flex items-center justify-center gap-2 h-10 px-6 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-900/20 transition-all active:scale-95">
            <span className="material-symbols-outlined !text-[20px]">add</span>
            <span>Yeni Konu</span>
          </Link>
        </div>

        {/* List */}
        <div className="flex flex-col rounded-xl bg-white dark:bg-background-dark border border-slate-200 dark:border-[#233648] overflow-hidden">
             {/* Pinned Topic */}
             <div className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 bg-slate-50 dark:bg-surface-dark/50 border-b border-slate-200 dark:border-[#233648] hover:bg-slate-100 dark:hover:bg-surface-dark transition-colors">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>
                <div className="shrink-0 pt-1 sm:pt-0">
                    <Link to="/profile/admin">
                        <div className="size-10 rounded-full bg-cover bg-center border border-slate-200 dark:border-[#233648]" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=admin")'}}></div>
                    </Link>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="material-symbols-outlined text-yellow-500 !text-[16px]" title="Pinned Topic">push_pin</span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 uppercase tracking-wide">Duyuru</span>
                    </div>
                    <Link to="/topic/1" className="block text-lg font-bold text-slate-900 dark:text-white hover:text-primary transition-colors truncate mb-1">
                        Forum Kuralları ve Erişilebilirlik Kılavuzu (Lütfen Okuyunuz)
                    </Link>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-[#92adc9]">
                        <Link to="/profile/admin" className="font-medium text-slate-900 dark:text-white hover:underline">Admin</Link>
                        <span>•</span>
                        <span>2 yıl önce</span>
                    </div>
                </div>
                <div className="flex items-center gap-6 sm:gap-8 self-end sm:self-center w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0 pl-14 sm:pl-0">
                    <div className="flex flex-col items-center min-w-[3rem]">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">425</span>
                        <span className="text-[10px] text-slate-500 dark:text-[#92adc9] uppercase">Cevap</span>
                    </div>
                    <div className="flex flex-col items-center min-w-[3rem]">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">12k</span>
                        <span className="text-[10px] text-slate-500 dark:text-[#92adc9] uppercase">Görüntüleme</span>
                    </div>
                </div>
             </div>

             {/* Topic Item */}
             <div className="group flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 border-b border-slate-200 dark:border-[#233648] hover:bg-slate-50 dark:hover:bg-surface-dark transition-colors">
                <div className="shrink-0 pt-1 sm:pt-0">
                    <Link to="/profile/ayse">
                        <div className="size-10 rounded-full bg-cover bg-center border border-slate-200 dark:border-[#233648]" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=ayse")'}}></div>
                    </Link>
                </div>
                <div className="flex-1 min-w-0">
                    <Link to="/topic/2" className="block text-lg font-bold text-slate-900 dark:text-white hover:text-primary transition-colors mb-1 break-words">
                        Android 14 TalkBack hareketleri ile ilgili sorun yaşayan var mı?
                    </Link>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-[#92adc9] mb-2">
                        <Link to="/profile/ayse" className="font-medium text-slate-900 dark:text-white hover:underline">Ayşe Yılmaz</Link>
                        <span>•</span>
                        <span>3 saat önce</span>
                    </div>
                    <div className="flex gap-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-[#233648] text-slate-500 dark:text-[#92adc9] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">#TalkBack</span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-[#233648] text-slate-500 dark:text-[#92adc9] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">#Android</span>
                    </div>
                </div>
                <div className="flex items-center gap-6 sm:gap-8 self-end sm:self-center w-full sm:w-auto justify-between sm:justify-end mt-2 sm:mt-0 pl-14 sm:pl-0">
                     <div className="flex flex-col items-center min-w-[3rem]">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">12</span>
                        <span className="text-[10px] text-slate-500 dark:text-[#92adc9] uppercase">Cevap</span>
                    </div>
                    <div className="flex flex-col items-center min-w-[3rem]">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">148</span>
                        <span className="text-[10px] text-slate-500 dark:text-[#92adc9] uppercase">Görüntüleme</span>
                    </div>
                </div>
             </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-4">
            <nav className="flex items-center gap-2">
                <button className="flex items-center justify-center size-9 rounded-lg border border-slate-200 dark:border-[#233648] bg-white dark:bg-surface-dark text-slate-500 dark:text-[#92adc9] hover:bg-slate-50 dark:hover:bg-[#233648] transition-colors disabled:opacity-50">
                    <span className="material-symbols-outlined !text-[18px]">chevron_left</span>
                </button>
                <button className="flex items-center justify-center size-9 rounded-lg bg-primary text-white font-medium shadow-lg shadow-blue-900/20">1</button>
                <button className="flex items-center justify-center size-9 rounded-lg border border-slate-200 dark:border-[#233648] bg-white dark:bg-surface-dark text-slate-500 dark:text-[#92adc9] hover:bg-slate-50 dark:hover:bg-[#233648] transition-colors">2</button>
                <button className="flex items-center justify-center size-9 rounded-lg border border-slate-200 dark:border-[#233648] bg-white dark:bg-surface-dark text-slate-500 dark:text-[#92adc9] hover:bg-slate-50 dark:hover:bg-[#233648] transition-colors">3</button>
                <span className="text-slate-500 dark:text-[#92adc9] px-2">...</span>
                <button className="flex items-center justify-center size-9 rounded-lg border border-slate-200 dark:border-[#233648] bg-white dark:bg-surface-dark text-slate-500 dark:text-[#92adc9] hover:bg-slate-50 dark:hover:bg-[#233648] transition-colors">12</button>
                <button className="flex items-center justify-center size-9 rounded-lg border border-slate-200 dark:border-[#233648] bg-white dark:bg-surface-dark text-slate-500 dark:text-[#92adc9] hover:bg-slate-50 dark:hover:bg-[#233648] transition-colors">
                    <span className="material-symbols-outlined !text-[18px]">chevron_right</span>
                </button>
            </nav>
        </div>
      </div>

      {/* Right Sidebar */}
      <aside className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
         <div className="rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#233648] p-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Kategori Hakkında</h3>
            <p className="text-slate-500 dark:text-[#92adc9] text-sm leading-relaxed mb-4">
                Bu kategori, görme, işitme veya fiziksel engellerle ilgili günlük yaşam ipuçları, teknoloji önerileri ve erişilebilirlik çözümlerini paylaşmak içindir.
            </p>
            <div className="flex items-center gap-4 py-3 border-t border-slate-200 dark:border-[#233648]">
                <div className="flex flex-col">
                    <span className="text-lg font-bold text-slate-900 dark:text-white">1.2k</span>
                    <span className="text-xs text-slate-500 dark:text-[#92adc9]">Konu</span>
                </div>
                <div className="w-px h-8 bg-slate-200 dark:bg-[#233648]"></div>
                <div className="flex flex-col">
                    <span className="text-lg font-bold text-slate-900 dark:text-white">8.5k</span>
                    <span className="text-xs text-slate-500 dark:text-[#92adc9]">Cevap</span>
                </div>
            </div>
         </div>
      </aside>
    </div>
  );
};

export default TopicList;