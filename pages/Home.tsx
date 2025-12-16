import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="w-full p-4 lg:p-6 lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
        {/* Left Sidebar (Navigation) */}
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2 sticky top-24 h-fit">
          <div className="flex flex-col gap-6 bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex flex-col gap-2">
              <h3 className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider px-3 mb-2">Kategoriler</h3>
              <Link to="/categories" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/10 text-primary dark:text-primary font-medium hover:bg-primary/20 transition-colors">
                <span className="material-symbols-outlined">forum</span>
                <span className="text-sm">Tüm Tartışmalar</span>
              </Link>
              <Link to="/category/saglik" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#233648] transition-colors group">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">monitor_heart</span>
                <span className="text-sm font-medium">Sağlık</span>
              </Link>
              <Link to="/category/haklar" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#233648] transition-colors group">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">gavel</span>
                <span className="text-sm font-medium">Haklar</span>
              </Link>
              <Link to="/category/teknoloji" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#233648] transition-colors group">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">devices</span>
                <span className="text-sm font-medium">Teknoloji</span>
              </Link>
              <Link to="/category/sosyal" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#233648] transition-colors group">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">groups</span>
                <span className="text-sm font-medium">Sosyal Yaşam</span>
              </Link>
            </div>
            <div className="w-full h-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex flex-col gap-2">
              <h3 className="text-slate-400 dark:text-slate-500 text-xs font-bold uppercase tracking-wider px-3 mb-2">Kişisel</h3>
              <Link to="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#233648] transition-colors group">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">chat_bubble</span>
                <span className="text-sm font-medium">Konularım</span>
              </Link>
              <Link to="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#233648] transition-colors group">
                <span className="material-symbols-outlined group-hover:text-primary transition-colors">mark_email_unread</span>
                <span className="text-sm font-medium">Okunmamış İletiler</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Center Column (Main Feed) */}
        <main className="col-span-1 lg:col-span-9 xl:col-span-7 flex flex-col gap-6">
          {/* Hero Section */}
          <div className="@container w-full bg-gradient-to-br from-primary/90 to-blue-700 rounded-xl overflow-hidden shadow-lg relative">
            {/* Decorative shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
            <div className="flex flex-col gap-6 px-6 py-8 md:py-10 relative z-10">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2 text-left">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm mb-2">
                    <span className="material-symbols-outlined text-[16px]">campaign</span>
                    <span>Topluluk Duyurusu</span>
                  </div>
                  <h1 className="text-white text-2xl md:text-3xl lg:text-4xl font-black leading-tight tracking-tight">
                    Engelsiz Forum'a Hoşgeldiniz
                  </h1>
                  <h2 className="text-blue-100 text-sm md:text-base font-normal leading-relaxed max-w-xl">
                    Herkes için erişilebilir, modern bilgi paylaşım platformu. Deneyimlerinizi paylaşın, sorular sorun ve topluluğumuzun bir parçası olun.
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3 mt-2">
                  <Link to="/new-topic" className="flex items-center justify-center rounded-lg h-10 px-5 bg-white text-primary text-sm font-bold shadow-md hover:bg-blue-50 transition-colors">
                    <span>Topluluğa Katıl</span>
                  </Link>
                  <Link to="/announcements" className="flex items-center justify-center rounded-lg h-10 px-5 bg-black/20 text-white hover:bg-black/30 text-sm font-bold backdrop-blur-sm transition-colors">
                    <span>Duyuruları Oku</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Feed Filters */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Son Tartışmalar</h2>
            <div className="flex bg-white dark:bg-surface-dark p-1 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
              <button className="px-3 py-1.5 rounded-md text-sm font-medium bg-primary text-white shadow-sm">Yeni</button>
              <button className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">Popüler</button>
              <button className="px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">Cevapsız</button>
            </div>
          </div>

          {/* Discussion List */}
          <div className="flex flex-col gap-3">
            {[
              {
                id: 1,
                title: "Yeni engelli hibe programına nasıl başvurulur?",
                desc: "Aile ve Sosyal Hizmetler Bakanlığı tarafından açıklanan yeni destek paketinin detaylarını inceleyen var mı? Başvuru şartlarında sağlık raporu süresiyle ilgili bir belirsizlik var...",
                author: "Ahmet K.",
                authorId: "ahmet",
                time: "2 saat önce",
                replies: 14,
                likes: 32,
                tag: "Haklar",
                tagColor: "text-primary",
                status: "Çözüldü",
                avatar: "https://i.pravatar.cc/150?u=Ahmet",
                categoryIcon: "gavel"
              },
              {
                id: 2,
                title: "2024 için en iyi Türkçe ekran okuyucu yazılımı hangisi?",
                desc: "Jaws ve NVDA arasındaki son güncellemeleri karşılaştıran bir yazı hazırlıyorum. Sizin deneyimleriniz neler? Özellikle Türkçe ses motorlarında hangisi daha doğal?",
                author: "Elif Y.",
                authorId: "elif",
                time: "4 saat önce",
                replies: 28,
                likes: 56,
                tag: "Teknoloji",
                tagColor: "text-purple-500",
                status: "Sıcak",
                avatar: "https://i.pravatar.cc/150?u=Elif",
                categoryIcon: "devices"
              },
              {
                id: 3,
                title: "İstanbul Anadolu Yakası buluşması hakkında",
                desc: "Arkadaşlar bu pazar Kadıköy'de düzenlemeyi planladığımız erişilebilir kafe buluşması için mekan önerilerinizi bekliyoruz. Tekerlekli sandalye girişine uygun olması şart.",
                author: "Mehmet T.",
                authorId: "mehmet",
                time: "1 gün önce",
                replies: 45,
                likes: 12,
                tag: "Sosyal Yaşam",
                tagColor: "text-pink-500",
                status: null,
                avatar: "https://i.pravatar.cc/150?u=Mehmet",
                categoryIcon: "groups"
              },
              {
                id: 4,
                title: "Diyabet yönetiminde yeni teknolojiler semineri notları",
                desc: "Dün katıldığım seminerde yapay pankreas sistemleri ve sürekli glikoz ölçüm cihazları hakkında çok önemli bilgiler paylaşıldı. Özet notları aşağıya ekliyorum.",
                author: "Zeynep B.",
                authorId: "zeynep",
                time: "1 gün önce",
                replies: 8,
                likes: 19,
                tag: "Sağlık",
                tagColor: "text-red-500",
                status: null,
                avatar: "https://i.pravatar.cc/150?u=Zeynep",
                categoryIcon: "monitor_heart"
              }
            ].map((topic) => (
              <div key={topic.id} className="block group">
                <article className="flex flex-col sm:flex-row gap-4 bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-primary/50 dark:hover:border-primary/50 transition-colors">
                  <div className="flex-shrink-0">
                    <Link to={`/profile/${topic.authorId}`} className="block relative group/avatar">
                        <div className="bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-white dark:border-[#233648] shadow-sm transition-transform group-hover/avatar:scale-105" style={{ backgroundImage: `url("${topic.avatar}")` }}></div>
                    </Link>
                  </div>
                  <div className="flex flex-1 flex-col justify-center gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link to={`/topic/${topic.id}`} className="text-slate-900 dark:text-white text-base md:text-lg font-bold leading-tight group-hover:text-primary transition-colors">{topic.title}</Link>
                      {topic.status && (
                        <span className={`hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${topic.status === 'Çözüldü' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800' : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-200 dark:border-orange-800'}`}>
                          {topic.status}
                        </span>
                      )}
                    </div>
                    <Link to={`/topic/${topic.id}`} className="text-slate-500 dark:text-[#92adc9] text-sm font-normal line-clamp-2 mb-1">
                      {topic.desc}
                    </Link>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-auto text-xs md:text-sm text-slate-400 dark:text-slate-500 font-medium">
                      <div className={`flex items-center gap-1 ${topic.tagColor}`}>
                        <span className="material-symbols-outlined text-[16px] md:text-[18px]">{topic.categoryIcon}</span>
                        <span>{topic.tag}</span>
                      </div>
                      <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                      <Link to={`/profile/${topic.authorId}`} className="hover:text-primary hover:underline transition-colors">{topic.author}</Link>
                      <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                      <span>{topic.time}</span>
                      <div className="flex items-center gap-3 ml-auto">
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">chat_bubble_outline</span> {topic.replies}</span>
                        <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">thumb_up</span> {topic.likes}</span>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4 mb-8">
            <button className="text-primary font-medium hover:underline flex items-center gap-2">
              Daha fazla göster <span className="material-symbols-outlined">expand_more</span>
            </button>
          </div>
        </main>

        {/* Right Sidebar (Widgets) */}
        <aside className="hidden xl:block xl:col-span-3 flex flex-col gap-6 sticky top-24 h-fit">
          {/* Stats Widget */}
          <div className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-slate-900 dark:text-white font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">bar_chart</span>
              Forum İstatistikleri
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1 p-3 bg-slate-50 dark:bg-[#111a22] rounded-lg text-center">
                <span className="text-2xl font-black text-slate-800 dark:text-white">1,240</span>
                <span className="text-xs text-slate-500 uppercase font-semibold">Aktif Üye</span>
              </div>
              <div className="flex flex-col gap-1 p-3 bg-slate-50 dark:bg-[#111a22] rounded-lg text-center">
                <span className="text-2xl font-black text-slate-800 dark:text-white">50K+</span>
                <span className="text-xs text-slate-500 uppercase font-semibold">İleti</span>
              </div>
            </div>
          </div>
          {/* Popular Tags */}
          <div className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-slate-900 dark:text-white font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">sell</span>
              Popüler Etiketler
            </h3>
            <div className="flex flex-wrap gap-2">
              {['#ÖTVMuafiyeti', '#EKPSS2024', '#Braille', '#İşitmeCihazı', '#EngelsizYaşam', '#Rehabilitasyon'].map(tag => (
                <a key={tag} href="#" className="px-3 py-1 bg-slate-100 dark:bg-[#111a22] hover:bg-primary/10 hover:text-primary text-slate-600 dark:text-slate-300 text-sm rounded-full transition-colors border border-transparent hover:border-primary/20">
                  {tag}
                </a>
              ))}
            </div>
          </div>
          {/* Online Members */}
          <div className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-slate-900 dark:text-white font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-green-500">fiber_manual_record</span>
                Çevrimiçi Üyeler
              </h3>
              <a href="#" className="text-xs text-primary font-medium hover:underline">Tümü</a>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { name: 'Caner D.', username: 'caner', role: 'Yönetici', img: 'https://i.pravatar.cc/150?u=Caner' },
                { name: 'Burak Ö.', username: 'burak', role: 'Üye', img: 'https://i.pravatar.cc/150?u=Burak' },
                { name: 'Ayşe M.', username: 'ayse', role: 'Moderatör', img: 'https://i.pravatar.cc/150?u=Ayse' }
              ].map((user, idx) => (
                <Link to={`/profile/${user.username}`} key={idx} className="flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-[#111a22] p-1 rounded-lg transition-colors">
                  <div className="relative">
                    <div className="bg-center bg-no-repeat bg-cover rounded-full h-8 w-8" style={{ backgroundImage: `url("${user.img}")` }}></div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-card-dark rounded-full"></span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{user.name}</span>
                    <span className="text-[10px] text-slate-500">{user.role}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Floating Action Button */}
      <Link to="/new-topic" className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 w-14 h-14 bg-primary text-white rounded-full shadow-xl shadow-primary/30 flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all focus:outline-none focus:ring-4 focus:ring-primary/50 group z-50">
        <span className="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform duration-300">add</span>
        <span className="sr-only">Yeni Konu Ekle</span>
      </Link>
    </div>
  );
};

export default Home;