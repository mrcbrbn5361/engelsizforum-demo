import React from 'react';
import { Link } from 'react-router-dom';

const TopicDetail: React.FC = () => {
  return (
    <div className="w-full p-4 lg:p-8">
      {/* Breadcrumbs */}
      <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-[#92adc9] mb-6">
        <Link to="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <Link to="/category/ulasim" className="hover:text-primary transition-colors">Ulaşım & Erişilebilirlik</Link>
        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
        <span className="text-slate-900 dark:text-white font-medium truncate max-w-[200px] sm:max-w-none">İstanbul metrosunda asansör erişimi sorunu</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 dark:border-[#233648] pb-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">Ulaşım</span>
                <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-[#92adc9]">
                    <span className="material-symbols-outlined text-[14px]">visibility</span>
                    342 Görüntülenme
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
                İstanbul metrosunda asansör erişimi sorunu
              </h1>
            </div>
            <button className="shrink-0 flex items-center justify-center gap-2 h-10 px-5 bg-white dark:bg-[#233648] border border-slate-200 dark:border-transparent rounded-lg text-slate-700 dark:text-white text-sm font-bold hover:bg-slate-50 dark:hover:bg-[#2a4055] transition-colors shadow-sm">
                <span className="material-symbols-outlined text-[20px]">notifications_active</span>
                <span>Takip Et</span>
            </button>
          </div>

          {/* Original Post */}
          <article className="bg-white dark:bg-card-dark rounded-xl shadow-sm border border-slate-100 dark:border-[#233648] overflow-hidden">
            <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <Link to="/profile/elif">
                             <div className="size-12 rounded-full bg-cover bg-center ring-2 ring-slate-100 dark:ring-[#233648]" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=elif")'}}></div>
                        </Link>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                                <Link to="/profile/elif" className="text-base font-bold text-slate-900 dark:text-white hover:underline hover:text-primary transition-colors">Elif Yılmaz</Link>
                                <span className="material-symbols-outlined text-primary text-[16px] filled" title="Doğrulanmış Üye">verified</span>
                            </div>
                            <span className="text-xs text-slate-500 dark:text-[#92adc9]">2 saat önce paylaşıldı</span>
                        </div>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                        <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                </div>
                <div className="prose dark:prose-invert max-w-none mb-8 text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                    <p>Merhabalar herkese,</p>
                    <p>İstanbul'daki metro istasyonlarında asansörlerin çalışmamasıyla ilgili sık sık sorun yaşıyorum. Özellikle M2 hattında bu durum çok yaygın ve bazen dakikalarca beklemek zorunda kalıyorum veya başka bir istasyona gitmem gerekiyor.</p>
                    <p>Beyaz Masa'ya defalarca bildirimde bulundum ancak kalıcı bir çözüm üretilmediğini hissediyorum. Siz bu durumla nasıl başa çıkıyorsunuz? Daha etkili bir şikayet mekanizması veya kullanabileceğim alternatif bir iletişim kanalı var mı?</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 md:gap-4 pt-6 border-t border-slate-100 dark:border-[#233648]">
                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#233648] text-slate-600 dark:text-[#92adc9] transition-colors group">
                        <span className="material-symbols-outlined group-hover:text-primary transition-colors">thumb_up</span>
                        <span className="font-semibold text-sm">12 Beğeni</span>
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-[#233648] text-slate-600 dark:text-[#92adc9] transition-colors">
                        <span className="material-symbols-outlined">share</span>
                        <span className="font-semibold text-sm hidden sm:inline">Paylaş</span>
                    </button>
                </div>
            </div>
          </article>
          
          <div className="flex items-center gap-4 py-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">3 Yanıt</h3>
            <div className="h-[1px] flex-1 bg-slate-200 dark:bg-[#233648]"></div>
          </div>

          {/* Replies */}
          <div className="flex flex-col gap-4">
            <div className="flex gap-4 p-6 bg-white dark:bg-[#1C2632] rounded-xl border border-slate-100 dark:border-[#233648]">
                <div className="shrink-0 hidden sm:block">
                    <Link to="/profile/ahmet">
                        <div className="size-10 rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=ahmet")'}}></div>
                    </Link>
                </div>
                <div className="flex flex-col flex-1 gap-2">
                    <div className="flex items-center justify-between">
                         <div className="flex items-center gap-2">
                             <Link to="/profile/ahmet" className="size-8 sm:hidden rounded-full bg-cover bg-center block" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=ahmet")'}}></Link>
                             <Link to="/profile/ahmet" className="text-sm font-bold text-slate-900 dark:text-white hover:underline hover:text-primary transition-colors">Ahmet Kaya</Link>
                             <span className="size-1 bg-slate-300 dark:bg-slate-600 rounded-full"></span>
                             <span className="text-xs text-slate-500 dark:text-[#92adc9]">45 dk önce</span>
                         </div>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed">
                        Ben genellikle İBB'nin erişilebilirlik haritasını kontrol ediyorum evden çıkmadan önce ama maalesef o da her zaman güncel olmuyor. Twitter üzerinden @ibb_beyazmasa hesabını etiketleyip fotoğraf atınca genelde daha hızlı dönüş yapıyorlar.
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                         <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-[#92adc9] hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-[18px]">thumb_up</span> 3
                         </button>
                         <button className="text-xs font-semibold text-slate-500 dark:text-[#92adc9] hover:text-slate-900 dark:hover:text-white transition-colors">Yanıtla</button>
                    </div>
                </div>
            </div>
          </div>

          {/* Editor */}
          <div className="mt-4 bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-[#233648] shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 transition-all">
             <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-100 dark:border-[#233648] bg-slate-50 dark:bg-[#1a2632]">
                <button className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-[#233648] text-slate-500 dark:text-slate-400">
                    <span className="material-symbols-outlined text-[20px]">format_bold</span>
                </button>
                <button className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-[#233648] text-slate-500 dark:text-slate-400">
                    <span className="material-symbols-outlined text-[20px]">format_italic</span>
                </button>
                 <button className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-[#233648] text-slate-500 dark:text-slate-400">
                    <span className="material-symbols-outlined text-[20px]">link</span>
                </button>
             </div>
             <textarea className="w-full bg-transparent border-none p-4 min-h-[160px] text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-0 resize-y" placeholder="Yanıtınızı buraya yazın..."></textarea>
             <div className="px-4 py-3 bg-white dark:bg-card-dark flex justify-end">
                <button className="flex items-center justify-center h-10 px-6 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-bold shadow-md shadow-blue-500/20 transition-all">Yanıtı Gönder</button>
             </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-100 dark:border-[#233648] shadow-sm p-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">topic</span>
                    Benzer Konular
                </h3>
                <div className="flex flex-col gap-4">
                    <Link to="#" className="group block">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors line-clamp-2">Otobüslerde engelli rampalarının açılmaması sorunu</p>
                        <span className="text-xs text-slate-500 dark:text-[#92adc9] mt-1 block">15 Yanıt • 1 gün önce</span>
                    </Link>
                    <div className="h-[1px] bg-slate-100 dark:bg-[#233648]"></div>
                    <Link to="#" className="group block">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors line-clamp-2">Beyaz Masa şikayet süreci hakkında</p>
                        <span className="text-xs text-slate-500 dark:text-[#92adc9] mt-1 block">42 Yanıt • 1 hafta önce</span>
                    </Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetail;