import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

// Mock Data for specific users
const USERS_DB: Record<string, any> = {
    "me": {
        name: "Ali Yılmaz",
        username: "ali_yilmaz",
        role: "Topluluk Lideri",
        bio: "Teknoloji meraklısı ve erişilebilirlik savunucusu. Engelsiz bir web için kod yazıyorum.",
        avatar: "https://i.pravatar.cc/300?u=ali",
        reputation: 1245,
        membership: "2 Yıl",
        posts: 84,
        solutions: 32,
        likes: 450,
        isMe: true
    },
    "ahmet": {
        name: "Ahmet Kaya",
        username: "ahmet_k",
        role: "Üye",
        bio: "Özel eğitim öğretmeni. Erişilebilir materyaller üzerine çalışıyorum.",
        avatar: "https://i.pravatar.cc/150?u=ahmet",
        reputation: 450,
        membership: "1 Yıl",
        posts: 42,
        solutions: 5,
        likes: 120,
        isMe: false
    },
    "elif": {
        name: "Elif Yılmaz",
        username: "elif_y",
        role: "Uzman",
        bio: "Erişilebilirlik test uzmanı. WCAG standartları hakkında sorularınızı bekliyorum.",
        avatar: "https://i.pravatar.cc/150?u=elif",
        reputation: 2100,
        membership: "3 Yıl",
        posts: 156,
        solutions: 89,
        likes: 850,
        isMe: false
    },
    "caner": {
        name: "Caner D.",
        username: "caner_d",
        role: "Yönetici",
        bio: "Forum yöneticisi ve yazılım geliştirici.",
        avatar: "https://i.pravatar.cc/150?u=Caner",
        reputation: 5000,
        membership: "4 Yıl",
        posts: 400,
        solutions: 200,
        likes: 1500,
        isMe: false
    }
};

const Profile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Logic: If no username is provided (path is /profile), show 'me'.
    // If username matches my logged-in name (mocked), show 'me'.
    // Otherwise look up the user.
    let userId = username;
    
    // Simulate finding specific user based on partial match or ID
    if (!userId) {
        setUser(USERS_DB["me"]);
    } else {
        // Simple mock lookup logic
        const key = Object.keys(USERS_DB).find(k => userId?.toLowerCase().includes(k));
        setUser(key ? USERS_DB[key] : USERS_DB["me"]); // Fallback to me if not found for demo
    }
  }, [username]);

  if (!user) return null;

  return (
    <div className="w-full p-4 lg:p-8">
      <div className="flex items-center gap-2 mb-6 text-sm">
         <Link to="/" className="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">Anasayfa</Link>
         <span className="text-slate-400 dark:text-slate-600">/</span>
         <span className="text-slate-900 dark:text-white font-medium">{user.isMe ? "Profilim" : "Kullanıcı Profili"}</span>
      </div>
      <div className="flex flex-col lg:flex-row gap-8">
         {/* Sidebar */}
         <aside className="w-full lg:w-80 shrink-0 space-y-6">
            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-6 flex flex-col items-center text-center shadow-sm relative">
                {/* Actions (Edit for me, Message/Follow for others) */}
                <div className="absolute top-4 right-4">
                    {user.isMe ? (
                         <Link to="/settings" className="p-2 text-slate-400 hover:text-primary transition-colors" title="Profil Düzenle">
                            <span className="material-symbols-outlined text-[20px]">edit</span>
                         </Link>
                    ) : (
                         <button className="p-2 text-slate-400 hover:text-primary transition-colors" title="Kullanıcıyı Şikayet Et">
                            <span className="material-symbols-outlined text-[20px]">flag</span>
                         </button>
                    )}
                </div>

                <div className="relative group">
                    <div className="size-32 bg-center bg-cover rounded-full ring-4 ring-slate-100 dark:ring-background-dark mb-4" style={{backgroundImage: `url("${user.avatar}")`}}></div>
                    {!user.isMe && (
                        <div className="absolute bottom-4 right-0 size-4 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full" title="Çevrimiçi"></div>
                    )}
                </div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{user.name}</h1>
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary mb-3">{user.role}</div>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">{user.bio}</p>
                
                {!user.isMe && (
                    <div className="flex gap-3 w-full mb-6">
                        <button className="flex-1 h-9 rounded-lg bg-primary text-white text-sm font-bold shadow-md hover:bg-blue-600 transition-colors flex items-center justify-center gap-2">
                             <span className="material-symbols-outlined text-[18px]">person_add</span> Takip Et
                        </button>
                        <button className="flex-1 h-9 rounded-lg bg-white dark:bg-[#111a22] border border-slate-300 dark:border-[#324d67] text-slate-700 dark:text-white text-sm font-bold hover:bg-slate-50 dark:hover:bg-[#1e2d3d] transition-colors flex items-center justify-center gap-2">
                             <span className="material-symbols-outlined text-[18px]">mail</span> Mesaj
                        </button>
                    </div>
                )}

                <div className="grid grid-cols-2 gap-3 w-full border-t border-slate-200 dark:border-border-dark pt-4">
                    <div className="flex flex-col items-center">
                        <span className="text-lg font-bold text-slate-900 dark:text-white">{user.reputation}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">İtibar</span>
                    </div>
                    <div className="flex flex-col items-center border-l border-slate-200 dark:border-border-dark">
                        <span className="text-lg font-bold text-slate-900 dark:text-white">{user.membership}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">Üyelik</span>
                    </div>
                </div>
            </div>
            
            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark p-2 shadow-sm">
                <nav className="flex flex-col gap-1">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium transition-colors w-full text-left">
                        <span className="material-symbols-outlined filled">dashboard</span> Genel Bakış
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-background-dark transition-colors w-full text-left">
                         <span className="material-symbols-outlined">article</span> {user.isMe ? "Gönderilerim" : "Gönderiler"}
                    </button>
                    {user.isMe && (
                        <Link to="/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-background-dark transition-colors w-full text-left">
                            <span className="material-symbols-outlined">settings</span> Ayarlar
                        </Link>
                    )}
                </nav>
            </div>
         </aside>

         {/* Main */}
         <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Genel Bakış</h2>
                {user.isMe && <span className="text-sm text-slate-500 dark:text-slate-400">Son güncelleme: Bugün 14:30</span>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                    { label: "Toplam Gönderi", val: user.posts, icon: "forum", color: "text-blue-500", bg: "bg-blue-500/10" },
                    { label: "Çözüm Önerisi", val: user.solutions, icon: "check_circle", color: "text-purple-500", bg: "bg-purple-500/10" },
                    { label: "Beğeni", val: user.likes, icon: "favorite", color: "text-pink-500", bg: "bg-pink-500/10" }
                ].map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-surface-dark p-5 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${stat.bg} p-2 rounded-lg ${stat.color}`}>
                                <span className="material-symbols-outlined">{stat.icon}</span>
                            </div>
                        </div>
                        <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.val}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                    </div>
                ))}
            </div>
            
            {/* Activity Feed */}
            <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-border-dark flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Son Aktiviteler</h3>
                    <button className="text-primary text-sm font-medium hover:underline">Tümünü Gör</button>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-border-dark">
                    <div className="p-6 hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors">
                        <div className="flex gap-4">
                            <div className="shrink-0 mt-1">
                                <div className="size-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                                    <span className="material-symbols-outlined text-[20px]">edit_note</span>
                                </div>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                                    <span className="font-medium text-slate-900 dark:text-white">{user.name}</span> bir konuya yanıt verdi <span className="mx-1">•</span> 2 saat önce
                                </p>
                                <Link to="/topic/2" className="block text-base font-semibold text-slate-900 dark:text-white hover:text-primary transition-colors mb-2">Erişilebilir Web Tasarımı: WCAG 2.1 Standartları Hakkında</Link>
                                <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">Renk kontrast oranları konusunda dikkat edilmesi gereken en önemli nokta...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Profile;