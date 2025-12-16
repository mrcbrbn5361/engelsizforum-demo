import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="w-full py-10 lg:py-16 px-4 md:px-8">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
         <div className="lg:col-span-8 flex flex-col gap-8">
             <div className="flex flex-col gap-3">
                 <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">Bizimle İletişime Geçin</h1>
                 <p className="text-lg text-slate-600 dark:text-[#92adc9] leading-relaxed max-w-2xl">Sorularınız, önerileriniz veya destek talepleriniz için aşağıdaki formu doldurabilirsiniz.</p>
             </div>
             <div className="bg-white dark:bg-[#192633] rounded-xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-[#233648]">
                 <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                     <div className="flex flex-col sm:flex-row gap-6">
                         <label className="flex flex-col flex-1 gap-2">
                             <span className="text-sm font-bold text-slate-900 dark:text-white">Ad Soyad</span>
                             <input className="w-full h-12 rounded-lg border border-slate-300 dark:border-[#233648] bg-white dark:bg-[#111a22] text-slate-900 dark:text-white px-4 focus:ring-2 focus:ring-primary" placeholder="Adınızı girin" type="text" />
                         </label>
                         <label className="flex flex-col flex-1 gap-2">
                             <span className="text-sm font-bold text-slate-900 dark:text-white">E-posta</span>
                             <input className="w-full h-12 rounded-lg border border-slate-300 dark:border-[#233648] bg-white dark:bg-[#111a22] text-slate-900 dark:text-white px-4 focus:ring-2 focus:ring-primary" placeholder="ornek@eposta.com" type="email" />
                         </label>
                     </div>
                     <label className="flex flex-col gap-2">
                         <span className="text-sm font-bold text-slate-900 dark:text-white">Konu</span>
                         <select className="w-full h-12 rounded-lg border border-slate-300 dark:border-[#233648] bg-white dark:bg-[#111a22] text-slate-900 dark:text-white px-4">
                             <option disabled selected>Bir konu seçiniz</option>
                             <option>Genel Soru</option>
                             <option>Teknik Destek</option>
                             <option>Geri Bildirim</option>
                         </select>
                     </label>
                     <label className="flex flex-col gap-2">
                         <span className="text-sm font-bold text-slate-900 dark:text-white">Mesajınız</span>
                         <textarea className="w-full min-h-[160px] rounded-lg border border-slate-300 dark:border-[#233648] bg-white dark:bg-[#111a22] text-slate-900 dark:text-white p-4 focus:ring-2 focus:ring-primary resize-y" placeholder="Mesajınızı buraya yazın..."></textarea>
                     </label>
                     <button className="w-full sm:w-auto px-8 h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2">
                         <span>Mesajı Gönder</span>
                         <span className="material-symbols-outlined">send</span>
                     </button>
                 </form>
             </div>
         </div>
         <aside className="lg:col-span-4 flex flex-col gap-6 lg:pt-20">
             <div className="bg-white dark:bg-[#192633] rounded-xl p-6 border border-slate-200 dark:border-[#233648] shadow-sm">
                 <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">İletişim Bilgileri</h3>
                 <div className="flex flex-col gap-4">
                     <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-[#111a22] transition-colors">
                         <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined">mail</span></div>
                         <div><p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase">E-posta</p><p className="text-sm font-medium text-slate-900 dark:text-white">info@engelsizforum.com</p></div>
                     </div>
                 </div>
             </div>
         </aside>
      </div>
    </div>
  );
};

export default Contact;