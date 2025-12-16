import React from 'react';
import { Link } from 'react-router-dom';

const Categories: React.FC = () => {
  return (
    <div className="flex justify-center py-5 px-4 md:px-10">
      <div className="flex flex-col max-w-[1200px] flex-1 w-full">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap gap-2 p-4 pt-0">
          <Link to="/" className="text-text-secondary-light dark:text-text-secondary hover:text-primary text-sm md:text-base font-medium">Ana Sayfa</Link>
          <span className="text-text-secondary-light dark:text-text-secondary text-sm md:text-base font-medium">/</span>
          <span className="text-slate-900 dark:text-white text-sm md:text-base font-medium">Tüm Kategoriler</span>
        </div>

        {/* Page Heading & Intro */}
        <div className="flex flex-col md:flex-row justify-between gap-6 p-4">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">Topluluk Kategorileri</h1>
            <p className="text-text-secondary-light dark:text-text-secondary text-base font-normal">
              İlgi alanlarınıza göre forumları keşfedin, deneyimlerinizi paylaşın ve topluluğumuzla etkileşime geçin.
            </p>
          </div>
          {/* Accessibility Controls */}
          <div className="flex items-start gap-2">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#344d65] hover:border-primary text-sm font-medium text-slate-900 dark:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">text_increase</span>
              <span className="hidden sm:inline">Metin</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#344d65] hover:border-primary text-sm font-medium text-slate-900 dark:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">contrast</span>
              <span className="hidden sm:inline">Kontrast</span>
            </button>
          </div>
        </div>

        {/* Search Bar & Filters */}
        <div className="px-4 py-2 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex w-full md:w-1/2 flex-1 items-stretch rounded-xl h-12 shadow-sm relative group focus-within:ring-2 focus-within:ring-primary transition-all">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 dark:text-[#92adc9]">search</span>
                </div>
                <input 
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border border-slate-200 dark:border-none bg-white dark:bg-surface-dark h-full placeholder:text-slate-400 dark:placeholder:text-[#92adc9] px-4 pl-11 text-base font-normal transition-all" 
                  placeholder="Kategori veya konu başlığı ara..." 
                />
            </div>
            {/* Filter Chips */}
            <div className="flex gap-2 flex-wrap flex-1 justify-start md:justify-end">
              <button className="flex h-10 items-center justify-center gap-x-2 rounded-lg bg-primary pl-3 pr-4 shadow-sm hover:opacity-90 transition-all text-white">
                <span className="material-symbols-outlined text-[20px]">grid_view</span>
                <span className="text-sm font-medium">Tümü</span>
              </button>
              <button className="flex h-10 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-transparent hover:border-primary pl-3 pr-4 transition-all text-slate-900 dark:text-white hover:text-primary">
                <span className="material-symbols-outlined text-[20px]">medical_services</span>
                <span className="text-sm font-medium">Sağlık</span>
              </button>
               <button className="flex h-10 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-transparent hover:border-primary pl-3 pr-4 transition-all text-slate-900 dark:text-white hover:text-primary">
                <span className="material-symbols-outlined text-[20px]">balance</span>
                <span className="text-sm font-medium">Hukuk</span>
              </button>
            </div>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="px-4 pb-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500 dark:text-[#92adc9]">Toplam 12 Kategori gösteriliyor</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-900 dark:text-white">Sırala:</span>
              <select className="bg-transparent text-sm font-bold text-primary border-none focus:ring-0 cursor-pointer pr-8 pl-0">
                <option>Popülerlik</option>
                <option>Yeni</option>
                <option>A-Z</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {[
                {
                    title: "Sağlık & Rehabilitasyon",
                    desc: "Tedavi yöntemleri, hastane önerileri, fizik tedavi süreçleri ve mental sağlık üzerine paylaşımlar.",
                    icon: "medical_services",
                    color: "text-primary",
                    bg: "bg-blue-100 dark:bg-blue-900/30",
                    new: 5,
                    topics: "1.2k",
                    msgs: "8.5k"
                },
                {
                    title: "Yasal Haklar & Mevzuat",
                    desc: "Engelli hakları, emeklilik şartları, vergi indirimleri ve hukuki süreçler hakkında bilgi alışverişi.",
                    icon: "balance",
                    color: "text-purple-600 dark:text-purple-400",
                    bg: "bg-purple-100 dark:bg-purple-900/30",
                    new: 0,
                    topics: "3.4k",
                    msgs: "12k"
                },
                {
                    title: "Teknoloji & Yardımcı Araçlar",
                    desc: "Tekerlekli sandalyeler, işitme cihazları, erişilebilirlik yazılımları ve ürün incelemeleri.",
                    icon: "devices",
                    color: "text-orange-600 dark:text-orange-400",
                    bg: "bg-orange-100 dark:bg-orange-900/30",
                    new: 12,
                    topics: "950",
                    msgs: "4.2k"
                },
                {
                    title: "Eğitim & İş Hayatı",
                    desc: "EKPSS süreçleri, iş ilanları, mesleki kurslar ve eğitim hayatında karşılaşılan sorunlar.",
                    icon: "work",
                    color: "text-teal-600 dark:text-teal-400",
                    bg: "bg-teal-100 dark:bg-teal-900/30",
                    new: 0,
                    topics: "5.1k",
                    msgs: "22k"
                },
                {
                    title: "Sosyal Yaşam & Etkinlikler",
                    desc: "Spor, hobi, sanat, tanışma etkinlikleri ve günlük hayata dair samimi sohbetler.",
                    icon: "groups",
                    color: "text-red-600 dark:text-red-400",
                    bg: "bg-red-100 dark:bg-red-900/30",
                    new: 0,
                    topics: "2.8k",
                    msgs: "15k"
                },
                {
                    title: "Erişilebilirlik Standartları",
                    desc: "Mimari engeller, web erişilebilirliği, toplu taşıma sorunları ve çözüm önerileri.",
                    icon: "accessibility_new",
                    color: "text-indigo-600 dark:text-indigo-400",
                    bg: "bg-indigo-100 dark:bg-indigo-900/30",
                    new: 0,
                    topics: "420",
                    msgs: "1.8k"
                }
             ].map((cat, idx) => (
                <Link to={`/category/${idx}`} key={idx} className="group flex flex-col bg-white dark:bg-surface-dark rounded-xl p-5 border border-slate-200 dark:border-[#344d65] hover:border-primary dark:hover:border-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-200">
                    <div className="flex items-start justify-between mb-3">
                        <div className={`size-12 rounded-lg ${cat.bg} flex items-center justify-center ${cat.color}`}>
                            <span className="material-symbols-outlined text-[28px]">{cat.icon}</span>
                        </div>
                        {cat.new > 0 && (
                            <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-2 py-1 rounded-full">+{cat.new} Yeni</span>
                        )}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">{cat.title}</h3>
                    <p className="text-text-secondary-light dark:text-text-secondary text-sm mb-4 line-clamp-2">
                        {cat.desc}
                    </p>
                    <div className="mt-auto pt-4 border-t border-slate-200 dark:border-[#344d65] flex items-center justify-between text-xs font-medium text-text-secondary-light dark:text-text-secondary">
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">topic</span> {cat.topics} Konu</span>
                            <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">chat</span> {cat.msgs} Mesaj</span>
                        </div>
                    </div>
                </Link>
             ))}
          </div>
          
          <div className="mt-8 flex justify-center">
            <button className="flex items-center gap-2 text-primary font-bold hover:underline">
                 Daha Fazla Göster <span className="material-symbols-outlined">expand_more</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;