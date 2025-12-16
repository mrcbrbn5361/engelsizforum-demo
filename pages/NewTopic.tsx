import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NewTopic: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check for mock authentication
    const auth = localStorage.getItem('isAuthenticated');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  if (isLoading) return null;

  if (!isAuthenticated) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-20 px-4">
        <div className="w-full max-w-md bg-white dark:bg-[#192633] rounded-xl border border-slate-200 dark:border-[#324d67] p-8 text-center shadow-lg">
          <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
             <span className="material-symbols-outlined text-4xl">lock</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Giriş Yapmalısınız</h1>
          <p className="text-slate-600 dark:text-[#92adc9] mb-8">
            Yeni bir konu başlatmak ve tartışmalara katılmak için lütfen hesabınıza giriş yapın veya kayıt olun.
          </p>
          <div className="flex flex-col gap-3">
             <Link to="/login" className="w-full h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2">
                Giriş Yap
             </Link>
             <Link to="/register" className="w-full h-12 bg-white dark:bg-[#111a22] border border-slate-300 dark:border-[#324d67] text-slate-700 dark:text-white font-bold rounded-lg hover:bg-slate-50 dark:hover:bg-[#1e2d3d] transition-all flex items-center justify-center gap-2">
                Kayıt Ol
             </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col items-center py-8 px-4 md:px-10 lg:px-20">
      <div className="w-full max-w-[960px] flex flex-col gap-6">
        <div className="flex flex-col gap-3 pb-4 border-b border-slate-200 dark:border-[#233648]">
          <div className="flex items-center gap-2 text-slate-500 dark:text-[#92adc9] text-sm mb-2">
            <Link to="/" className="hover:underline hover:text-primary">Ana Sayfa</Link>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <Link to="/categories" className="hover:underline hover:text-primary">Forumlar</Link>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
            <span className="text-slate-900 dark:text-white font-medium">Yeni Konu</span>
          </div>
          <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Yeni Konu Oluştur</h1>
          <p className="text-slate-500 dark:text-[#92adc9] text-base font-normal leading-normal max-w-2xl">
            Sorunuzu, deneyiminizi veya tartışma konunuzu toplulukla paylaşın. Engelsiz bir iletişim için lütfen anlaşılır bir dil kullanmaya özen gösterin.
          </p>
        </div>

        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 flex flex-col gap-2">
                <label className="text-slate-900 dark:text-white text-base font-medium leading-normal" htmlFor="topic-title">Konu Başlığı <span className="text-red-500">*</span></label>
                <input className="form-input flex w-full min-w-0 flex-1 rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#192633] h-14 placeholder:text-slate-400 dark:placeholder-slate-500 px-4 text-base font-normal" id="topic-title" placeholder="Örn: Tekerlekli sandalye ile toplu taşıma kullanımı hakkında deneyimler" type="text" />
            </div>
            <div className="md:col-span-4 flex flex-col gap-2">
                <label className="text-slate-900 dark:text-white text-base font-medium leading-normal" htmlFor="category-select">Kategori <span className="text-red-500">*</span></label>
                <div className="relative">
                    <select className="form-select w-full appearance-none rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#192633] h-14 px-4 pr-10 text-base font-normal cursor-pointer" id="category-select">
                        <option disabled selected>Kategori Seçiniz</option>
                        <option value="saglik">Sağlık & Rehabilitasyon</option>
                        <option value="hukuk">Yasal Haklar & Mevzuat</option>
                        <option value="teknoloji">Erişilebilir Teknoloji</option>
                    </select>
                </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
             <label className="text-slate-900 dark:text-white text-base font-medium leading-normal">İçerik <span className="text-red-500">*</span></label>
             <div className="flex flex-col rounded-lg border border-slate-300 dark:border-[#324d67] overflow-hidden bg-white dark:bg-[#192633]">
                <div className="flex items-center gap-1 p-2 bg-slate-50 dark:bg-[#233648] border-b border-slate-200 dark:border-[#324d67] overflow-x-auto">
                    <button className="p-2 rounded hover:bg-slate-200 dark:hover:bg-[#1a2632] text-slate-600 dark:text-[#92adc9] transition-colors" type="button"><span className="material-symbols-outlined text-xl">format_bold</span></button>
                    <button className="p-2 rounded hover:bg-slate-200 dark:hover:bg-[#1a2632] text-slate-600 dark:text-[#92adc9] transition-colors" type="button"><span className="material-symbols-outlined text-xl">format_italic</span></button>
                    <button className="p-2 rounded hover:bg-slate-200 dark:hover:bg-[#1a2632] text-slate-600 dark:text-[#92adc9] transition-colors" type="button"><span className="material-symbols-outlined text-xl">format_list_bulleted</span></button>
                </div>
                <textarea className="w-full h-64 p-4 bg-transparent text-slate-900 dark:text-white border-none focus:ring-0 resize-none placeholder-slate-400 dark:placeholder-slate-600" placeholder="Buraya yazmaya başlayın..."></textarea>
             </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-slate-900 dark:text-white text-base font-medium leading-normal">Etiketler</label>
            <div className="flex flex-wrap items-center gap-2 p-2 w-full rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#192633]">
                 <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/20 text-primary border border-primary/30">
                     #Erişilebilirlik
                     <button className="ml-1.5 inline-flex items-center justify-center rounded-full h-4 w-4 hover:bg-primary hover:text-white transition-colors"><span className="material-symbols-outlined text-[12px] font-bold">close</span></button>
                 </span>
                 <input className="flex-1 min-w-[120px] border-none bg-transparent p-2 text-base text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-[#92adc9] focus:ring-0 focus:outline-none" placeholder="Etiket ekle..." type="text"/>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-2 border-t border-slate-200 dark:border-[#233648]">
             <button className="text-slate-500 dark:text-[#92adc9] hover:text-red-500 text-sm font-medium px-4 py-2 transition-colors flex items-center gap-2" type="button">
                 <span className="material-symbols-outlined text-lg">delete</span> Taslağı Sil
             </button>
             <div className="flex w-full sm:w-auto gap-3">
                 <button className="flex-1 sm:flex-none min-w-[120px] h-12 rounded-lg border border-slate-300 dark:border-[#324d67] bg-transparent text-slate-700 dark:text-white text-base font-bold hover:bg-slate-100 dark:hover:bg-[#233648] transition-colors" type="button">Önizleme</button>
                 <button className="flex-1 sm:flex-none min-w-[160px] h-12 rounded-lg bg-primary text-white text-base font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-600 transition-all flex items-center justify-center gap-2" type="submit">
                     <span className="material-symbols-outlined text-xl">send</span> Konuyu Yayınla
                 </button>
             </div>
          </div>
        </form>

        <div className="mt-8 p-6 rounded-xl bg-blue-50 dark:bg-[#233648]/50 border border-blue-100 dark:border-[#324d67]">
           <div className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-blue-100 dark:bg-[#233648] text-primary shrink-0"><span className="material-symbols-outlined">info</span></div>
              <div>
                  <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-2">Paylaşım Kuralları</h3>
                  <ul className="list-disc list-inside text-slate-600 dark:text-[#92adc9] text-sm space-y-1">
                      <li>Lütfen başkalarına karşı saygılı ve nazik olun.</li>
                      <li>Konu başlığınızın içeriği net bir şekilde yansıttığından emin olun.</li>
                      <li>Kişisel bilgilerinizi (telefon, adres vb.) herkesle paylaşmaktan kaçının.</li>
                  </ul>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default NewTopic;