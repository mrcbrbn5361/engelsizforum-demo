import React from 'react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col grow">
       <div className="w-full bg-white dark:bg-[#1a2632]">
          <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-40 py-8 lg:py-12 flex flex-col lg:flex-row gap-8 items-center">
             <div className="w-full lg:w-1/2 flex flex-col gap-6 text-left">
                <h1 className="text-slate-900 dark:text-white text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em]">Engelsiz Forum Hakkında</h1>
                <p className="text-slate-900 dark:text-slate-300 text-lg font-normal leading-relaxed">Biz, dijital dünyadaki engelleri kaldıran, herkes için erişilebilir ve kapsayıcı bir topluluğuz.</p>
                <button className="w-fit rounded-lg h-12 px-6 bg-primary text-white font-bold shadow-lg">Topluluğa Katıl</button>
             </div>
             <div className="w-full lg:w-1/2 rounded-xl overflow-hidden shadow-2xl">
                 <div className="w-full aspect-video bg-slate-300 bg-center bg-cover" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=2070&auto=format&fit=crop")'}}></div>
             </div>
          </div>
       </div>
       <div className="max-w-[1280px] mx-auto px-4 md:px-10 lg:px-20 py-10 w-full flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-64 shrink-0">
             <div className="sticky top-[140px] bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
                <nav className="flex flex-col gap-1">
                   <a href="#vizyon" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-medium text-sm">Vizyon & Misyon</a>
                   <a href="#sss" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-medium text-sm">Sıkça Sorulan Sorular</a>
                </nav>
             </div>
          </aside>
          <div className="flex-1 flex flex-col gap-10">
              <section id="vizyon">
                  <h2 className="text-slate-900 dark:text-white text-3xl font-bold mb-6">Vizyon ve Misyonumuz</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white dark:bg-[#1a2632] p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Vizyonumuz</h3>
                          <p className="text-slate-500 dark:text-slate-400 text-sm">Teknolojinin gücünü kullanarak engelsiz bir dijital ekosistem yaratmak.</p>
                      </div>
                      <div className="bg-white dark:bg-[#1a2632] p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Misyonumuz</h3>
                          <p className="text-slate-500 dark:text-slate-400 text-sm">Dayanışmayı güçlendirmek ve dijital okuryazarlığı herkes için mümkün kılmak.</p>
                      </div>
                  </div>
              </section>
              <section id="sss">
                  <h2 className="text-slate-900 dark:text-white text-3xl font-bold mb-6">Sıkça Sorulan Sorular</h2>
                  <div className="flex flex-col gap-4">
                      <details className="group bg-white dark:bg-[#1a2632] border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                          <summary className="font-semibold cursor-pointer flex justify-between items-center text-slate-900 dark:text-white">
                              Şifremi nasıl sıfırlarım? <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                          </summary>
                          <div className="mt-2 text-slate-500 dark:text-slate-400 text-sm">Giriş sayfasındaki "Şifremi Unuttum" bağlantısına tıklayarak sıfırlayabilirsiniz.</div>
                      </details>
                       <details className="group bg-white dark:bg-[#1a2632] border border-slate-200 dark:border-slate-700 rounded-xl p-4">
                          <summary className="font-semibold cursor-pointer flex justify-between items-center text-slate-900 dark:text-white">
                              Yeni konu nasıl açılır? <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
                          </summary>
                          <div className="mt-2 text-slate-500 dark:text-slate-400 text-sm">İlgili kategoriye gidip "Yeni Konu" butonuna tıklayarak başlık oluşturabilirsiniz.</div>
                      </details>
                  </div>
              </section>
          </div>
       </div>
    </div>
  );
};

export default About;