import React from 'react';
import { Link } from 'react-router-dom';

const Search: React.FC = () => {
  return (
    <div className="p-4 md:px-10 lg:px-20 py-6">
       <div className="flex flex-col gap-6">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-6">
             <div className="flex flex-col gap-2">
                <h1 className="text-slate-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">"Ekran Okuyucu" için arama sonuçları</h1>
                <p className="text-slate-500 dark:text-[#92adc9] text-sm">Toplam 24 sonuç bulundu (0.32 saniye)</p>
             </div>
             <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#233648] rounded-lg text-sm font-medium text-slate-900 dark:text-white border border-slate-200 dark:border-transparent">
                 <span className="material-symbols-outlined text-[20px]">sort</span>
                 <span>Sıralama: En İlgili</span>
             </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
             <aside className="col-span-1 flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                   <h3 className="text-slate-900 dark:text-white font-semibold text-lg flex items-center gap-2"><span className="material-symbols-outlined text-primary">schedule</span> Zaman Aralığı</h3>
                   <div className="flex flex-col gap-2 pl-1">
                      {["Herhangi bir zaman", "Son 24 saat", "Geçen Hafta", "Geçen Ay"].map((l, i) => (
                          <label key={i} className="flex items-center gap-3 cursor-pointer group">
                             <input type="radio" name="time" className="appearance-none size-4 rounded-full border border-slate-400 dark:border-[#92adc9] bg-transparent checked:border-primary checked:bg-primary focus:ring-0" />
                             <span className="text-slate-600 dark:text-[#92adc9] text-sm">{l}</span>
                          </label>
                      ))}
                   </div>
                </div>
                <div className="h-px bg-slate-200 dark:bg-[#233648]"></div>
                <div className="flex flex-col gap-3">
                   <h3 className="text-slate-900 dark:text-white font-semibold text-lg flex items-center gap-2"><span className="material-symbols-outlined text-primary">category</span> Kategoriler</h3>
                   <div className="flex flex-col gap-2 pl-1">
                      {["Yazılım Desteği", "Donanım", "Sosyal Alan", "Erişilebilirlik Haberleri"].map((l, i) => (
                          <label key={i} className="flex items-center gap-3 cursor-pointer group">
                             <input type="checkbox" className="appearance-none size-4 rounded border border-slate-400 dark:border-[#92adc9] bg-transparent checked:bg-primary checked:border-primary focus:ring-0" checked={i < 2} readOnly />
                             <span className="text-slate-600 dark:text-[#92adc9] text-sm">{l}</span>
                          </label>
                      ))}
                   </div>
                </div>
             </aside>
             
             <main className="col-span-1 lg:col-span-3 flex flex-col gap-6">
                <div className="flex flex-col p-5 rounded-xl bg-white dark:bg-[#1A2633] border border-slate-200 dark:border-[#233648] hover:border-primary/50 transition-colors">
                   <div className="flex items-center gap-3 mb-3">
                      <div className="size-8 rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=ahmet")'}}></div>
                      <div className="flex flex-col">
                         <p className="text-slate-900 dark:text-white text-sm font-medium leading-none">Ahmet Yılmaz</p>
                         <div className="flex items-center gap-2 mt-1">
                             <span className="text-slate-500 dark:text-[#92adc9] text-xs">2 saat önce</span>
                             <span className="size-1 rounded-full bg-slate-400"></span>
                             <span className="text-primary text-xs font-medium">Yazılım Desteği</span>
                         </div>
                      </div>
                   </div>
                   <Link to="/topic/10" className="text-lg font-bold text-slate-900 dark:text-white hover:text-primary transition-colors">Windows 11 için en iyi <span className="bg-primary/20 text-blue-700 dark:text-blue-200 px-1 rounded">ekran okuyucu</span> ayarları nelerdir?</Link>
                   <p className="text-slate-600 dark:text-[#92adc9] mt-2 text-sm leading-relaxed">Yeni bir bilgisayar aldım ve NVDA ile JAWS arasında kararsız kaldım...</p>
                </div>
                
                <div className="flex flex-col md:flex-row items-center p-5 rounded-xl bg-white dark:bg-[#1A2633] border border-slate-200 dark:border-[#233648] gap-4">
                    <div className="relative shrink-0">
                        <div className="size-16 rounded-full bg-cover bg-center border-2 border-primary" style={{backgroundImage: 'url("https://i.pravatar.cc/150?u=ayse")'}}></div>
                        <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">UZMAN</div>
                    </div>
                    <div className="flex flex-col items-center md:items-start flex-1 text-center md:text-left">
                        <h3 className="text-slate-900 dark:text-white text-lg font-bold">Ayşe Demir</h3>
                        <p className="text-slate-500 dark:text-[#92adc9] text-sm mt-1">Erişilebilirlik Uzmanı @ TechGlobal</p>
                        <div className="flex gap-2 mt-2">
                            <span className="px-2 py-1 rounded bg-slate-100 dark:bg-[#233648] text-xs font-medium text-slate-600 dark:text-[#92adc9]">NVDA</span>
                            <span className="px-2 py-1 rounded bg-slate-100 dark:bg-[#233648] text-xs font-medium text-slate-600 dark:text-[#92adc9]">VoiceOver</span>
                        </div>
                    </div>
                </div>
             </main>
          </div>
       </div>
    </div>
  );
};

export default Search;