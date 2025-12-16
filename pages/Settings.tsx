import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'account' | 'notifications'>('profile');

  return (
    <div className="w-full p-4 lg:p-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 mb-6 text-sm">
         <Link to="/" className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Anasayfa</Link>
         <span className="text-slate-400 dark:text-slate-600">/</span>
         <span className="text-slate-900 dark:text-white font-medium">Ayarlar</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-[#233648] overflow-hidden shadow-sm sticky top-24">
                <nav className="flex flex-col p-2">
                    <button 
                        onClick={() => setActiveTab('profile')}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'profile' ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#111a22]'}`}
                    >
                        <span className={`material-symbols-outlined ${activeTab === 'profile' ? 'filled' : ''}`}>person</span>
                        Profil Ayarları
                    </button>
                    <button 
                         onClick={() => setActiveTab('account')}
                         className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'account' ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#111a22]'}`}
                    >
                        <span className={`material-symbols-outlined ${activeTab === 'account' ? 'filled' : ''}`}>manage_accounts</span>
                        Hesap Güvenliği
                    </button>
                    <button 
                         onClick={() => setActiveTab('notifications')}
                         className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === 'notifications' ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#111a22]'}`}
                    >
                        <span className={`material-symbols-outlined ${activeTab === 'notifications' ? 'filled' : ''}`}>notifications</span>
                        Bildirimler
                    </button>
                </nav>
            </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1">
            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-[#233648] p-6 lg:p-8 shadow-sm">
                
                {/* Profile Settings Tab */}
                {activeTab === 'profile' && (
                    <div className="flex flex-col gap-6">
                        <div className="pb-4 border-b border-slate-200 dark:border-[#233648]">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Profil Bilgileri</h2>
                            <p className="text-sm text-slate-500 dark:text-[#92adc9]">Diğer kullanıcıların sizi nasıl göreceğini buradan yönetebilirsiniz.</p>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-6 items-start">
                             <div className="shrink-0 flex flex-col items-center gap-3">
                                <div className="size-24 rounded-full bg-cover bg-center border-4 border-slate-100 dark:border-[#111a22]" style={{backgroundImage: 'url("https://i.pravatar.cc/300?u=ali")'}}></div>
                                <button className="text-primary text-sm font-bold hover:underline">Fotoğrafı Değiştir</button>
                             </div>
                             <div className="flex-1 w-full grid grid-cols-1 gap-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <label className="flex flex-col gap-2">
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Ad Soyad</span>
                                        <input type="text" defaultValue="Ali Yılmaz" className="h-11 rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#111a22] px-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary" />
                                    </label>
                                    <label className="flex flex-col gap-2">
                                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Ünvan</span>
                                        <input type="text" defaultValue="Topluluk Lideri" className="h-11 rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#111a22] px-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary" />
                                    </label>
                                </div>
                                <label className="flex flex-col gap-2">
                                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Hakkımda</span>
                                    <textarea className="min-h-[120px] rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#111a22] p-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary leading-relaxed" defaultValue="Teknoloji meraklısı ve erişilebilirlik savunucusu. Engelsiz bir web için kod yazıyorum."></textarea>
                                    <p className="text-xs text-slate-500">Kısa biyografiniz profil sayfanızda görüntülenecektir.</p>
                                </label>
                             </div>
                        </div>
                    </div>
                )}

                {/* Account Settings Tab */}
                {activeTab === 'account' && (
                     <div className="flex flex-col gap-6">
                        <div className="pb-4 border-b border-slate-200 dark:border-[#233648]">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Hesap Güvenliği</h2>
                            <p className="text-sm text-slate-500 dark:text-[#92adc9]">E-posta adresinizi ve şifrenizi buradan güncelleyebilirsiniz.</p>
                        </div>
                        
                        <div className="flex flex-col gap-6 max-w-lg">
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">E-posta Adresi</span>
                                <input type="email" defaultValue="ali@example.com" className="h-11 rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#111a22] px-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary" />
                            </label>
                            
                            <div className="h-px bg-slate-200 dark:bg-[#233648] my-2"></div>

                            <h3 className="text-base font-bold text-slate-900 dark:text-white">Şifre Değiştir</h3>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Mevcut Şifre</span>
                                <input type="password" placeholder="••••••••" className="h-11 rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#111a22] px-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary" />
                            </label>
                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Yeni Şifre</span>
                                <input type="password" placeholder="En az 8 karakter" className="h-11 rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#111a22] px-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary" />
                            </label>
                             <label className="flex flex-col gap-2">
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Yeni Şifre (Tekrar)</span>
                                <input type="password" placeholder="Şifrenizi doğrulayın" className="h-11 rounded-lg border border-slate-300 dark:border-[#324d67] bg-white dark:bg-[#111a22] px-3 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary" />
                            </label>
                        </div>
                     </div>
                )}

                {/* Notifications Tab */}
                {activeTab === 'notifications' && (
                     <div className="flex flex-col gap-6">
                        <div className="pb-4 border-b border-slate-200 dark:border-[#233648]">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Bildirim Tercihleri</h2>
                            <p className="text-sm text-slate-500 dark:text-[#92adc9]">Hangi durumlarda bildirim almak istediğinizi seçin.</p>
                        </div>

                        <div className="flex flex-col gap-4">
                            {[
                                { title: "E-posta Bildirimleri", desc: "Konularıma cevap geldiğinde e-posta al." },
                                { title: "Yeni Mesajlar", desc: "Özel mesaj aldığımda bildir." },
                                { title: "Haftalık Bülten", desc: "Popüler konuları haftalık özet olarak gönder." },
                                { title: "Mentions", desc: "Birisi beni etiketlediğinde haber ver." }
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 dark:border-[#233648] hover:bg-slate-50 dark:hover:bg-[#111a22] transition-colors">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</span>
                                        <span className="text-xs text-slate-500 dark:text-[#92adc9]">{item.desc}</span>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" defaultChecked={idx !== 2} className="sr-only peer" />
                                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                     </div>
                )}

                {/* Save Button (Common) */}
                <div className="pt-6 mt-8 border-t border-slate-200 dark:border-[#233648] flex justify-end">
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/20 transition-all">
                        <span className="material-symbols-outlined text-[20px]">save</span>
                        Kaydet
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;