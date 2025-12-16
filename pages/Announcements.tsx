import React from 'react';
import { Link } from 'react-router-dom';

const Announcements: React.FC = () => {
  return (
    <div className="flex justify-center py-5 px-4 md:px-10">
      <div className="flex flex-col max-w-[1000px] flex-1 w-full gap-6">
        {/* Breadcrumbs */}
        <div className="flex flex-wrap gap-2 p-2">
          <Link to="/" className="text-text-secondary-light dark:text-text-secondary hover:text-primary text-sm md:text-base font-medium">Ana Sayfa</Link>
          <span className="text-text-secondary-light dark:text-text-secondary text-sm md:text-base font-medium">/</span>
          <span className="text-slate-900 dark:text-white text-sm md:text-base font-medium">Duyurular</span>
        </div>

        <div className="flex flex-col gap-2">
           <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black">Topluluk Duyuruları</h1>
           <p className="text-slate-500 dark:text-[#92adc9]">Forum kuralları, güncellemeler ve topluluk etkinlikleri hakkında önemli bilgiler.</p>
        </div>

        <div className="flex flex-col gap-4">
             {/* Announcement 1 */}
             <div className="flex flex-col sm:flex-row gap-4 p-6 bg-white dark:bg-surface-dark border-l-4 border-l-primary border-y border-r border-slate-200 dark:border-slate-800 rounded-r-xl shadow-sm">
                <div className="shrink-0">
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-2xl">campaign</span>
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                         <h2 className="text-lg font-bold text-slate-900 dark:text-white">Forum Kuralları Güncellendi</h2>
                         <span className="text-xs font-medium text-slate-500 dark:text-[#92adc9]">2 saat önce</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                        Daha güvenli ve kapsayıcı bir ortam sağlamak amacıyla topluluk kurallarımızda bazı değişiklikler yaptık. Özellikle "Nezaket ve Saygı" bölümüne eklenen yeni maddeleri incelemenizi rica ederiz.
                    </p>
                    <Link to="/topic/1" className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                        Devamını Oku <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                </div>
             </div>

             {/* Announcement 2 */}
             <div className="flex flex-col sm:flex-row gap-4 p-6 bg-white dark:bg-surface-dark border-l-4 border-l-orange-500 border-y border-r border-slate-200 dark:border-slate-800 rounded-r-xl shadow-sm">
                <div className="shrink-0">
                    <div className="size-12 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                        <span className="material-symbols-outlined text-2xl">build</span>
                    </div>
                </div>
                <div className="flex-1">
                     <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                         <h2 className="text-lg font-bold text-slate-900 dark:text-white">Planlı Bakım Çalışması</h2>
                         <span className="text-xs font-medium text-slate-500 dark:text-[#92adc9]">1 gün önce</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                        Sunucularımızda yapılacak iyileştirmeler nedeniyle 15 Ekim Pazar gecesi 02:00 - 04:00 saatleri arasında foruma erişimde kısa süreli kesintiler yaşanabilir. Anlayışınız için teşekkür ederiz.
                    </p>
                </div>
             </div>

             {/* Announcement 3 */}
             <div className="flex flex-col sm:flex-row gap-4 p-6 bg-white dark:bg-surface-dark border-l-4 border-l-green-500 border-y border-r border-slate-200 dark:border-slate-800 rounded-r-xl shadow-sm">
                <div className="shrink-0">
                    <div className="size-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                        <span className="material-symbols-outlined text-2xl">group_add</span>
                    </div>
                </div>
                <div className="flex-1">
                     <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                         <h2 className="text-lg font-bold text-slate-900 dark:text-white">Yeni Moderatör Alımları Başladı</h2>
                         <span className="text-xs font-medium text-slate-500 dark:text-[#92adc9]">3 gün önce</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4">
                        Topluluğumuz büyüyor! Ekibimize katılmak, tartışmaları düzenlemek ve yeni üyelere rehberlik etmek isteyen gönüllü moderatör adaylarını bekliyoruz. Başvuru formu için aşağıdaki bağlantıyı kullanabilirsiniz.
                    </p>
                    <button className="text-primary text-sm font-bold hover:underline flex items-center gap-1">
                        Başvuru Formu <span className="material-symbols-outlined text-sm">open_in_new</span>
                    </button>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;