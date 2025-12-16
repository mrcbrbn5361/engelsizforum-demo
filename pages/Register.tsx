import React from 'react';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  return (
    <div className="bg-[#111a22] min-h-screen flex flex-col items-center justify-center p-4">
       <div className="w-full max-w-[480px] flex flex-col gap-6">
          <div className="text-center space-y-2">
             <h1 className="text-white tracking-tight text-3xl font-bold leading-tight">Aramıza Katılın</h1>
             <p className="text-[#92adc9] text-base font-normal">Deneyimlerinizi paylaşmak ve topluluğa destek olmak için ücretsiz hesap oluşturun.</p>
          </div>
          
          <div className="bg-[#192633] rounded-xl border border-[#324d67] shadow-2xl overflow-hidden">
             <div className="flex border-b border-[#324d67]">
                <Link to="/login" className="flex-1 py-4 text-center border-b-[3px] border-transparent hover:bg-[#1e2d3d]/50 text-[#92adc9] hover:text-white text-sm font-bold tracking-wide transition-colors">Giriş Yap</Link>
                <div className="flex-1 py-4 text-center border-b-[3px] border-primary bg-[#1e2d3d] text-white text-sm font-bold tracking-wide">Kayıt Ol</div>
             </div>
             <div className="p-6 sm:p-8 flex flex-col gap-5">
                <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                   <div className="flex flex-col gap-2">
                      <label className="text-white text-sm font-medium">Kullanıcı Adı</label>
                      <div className="relative">
                         <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92adc9]"><span className="material-symbols-outlined text-[20px]">person</span></span>
                         <input className="w-full h-12 pl-11 pr-4 rounded-lg bg-[#111a22] border border-[#324d67] text-white placeholder-[#92adc9] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all" placeholder="Kullanıcı adı seçin" type="text" />
                      </div>
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-white text-sm font-medium">E-posta Adresi</label>
                      <div className="relative">
                         <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92adc9]"><span className="material-symbols-outlined text-[20px]">mail</span></span>
                         <input className="w-full h-12 pl-11 pr-4 rounded-lg bg-[#111a22] border border-[#324d67] text-white placeholder-[#92adc9] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all" placeholder="ornek@email.com" type="email" />
                      </div>
                   </div>
                   <div className="flex flex-col gap-2">
                      <label className="text-white text-sm font-medium">Şifre</label>
                      <div className="relative">
                         <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92adc9]"><span className="material-symbols-outlined text-[20px]">lock</span></span>
                         <input className="w-full h-12 pl-11 pr-11 rounded-lg bg-[#111a22] border border-[#324d67] text-white placeholder-[#92adc9] focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all" placeholder="En az 6 karakter" type="password" />
                         <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[#92adc9] hover:text-white"><span className="material-symbols-outlined text-[20px]">visibility</span></button>
                      </div>
                   </div>
                   <div className="flex items-start gap-3">
                       <input type="checkbox" className="mt-1 appearance-none size-5 rounded border border-[#324d67] bg-[#111a22] checked:bg-primary checked:border-primary focus:ring-0 cursor-pointer" />
                       <span className="text-xs text-[#92adc9] leading-snug">
                           <a href="#" className="text-primary hover:underline">Kullanım Şartları</a>'nı ve <a href="#" className="text-primary hover:underline">Gizlilik Politikası</a>'nı okudum, kabul ediyorum.
                       </span>
                   </div>
                   <button className="w-full h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                       <span>Hesap Oluştur</span>
                       <span className="material-symbols-outlined text-[20px]">person_add</span>
                   </button>
                </form>
                <div className="relative flex py-2 items-center">
                   <div className="flex-grow border-t border-[#324d67]"></div>
                   <span className="flex-shrink-0 mx-4 text-[#92adc9] text-xs uppercase font-bold tracking-wider">veya</span>
                   <div className="flex-grow border-t border-[#324d67]"></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                   <button className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#111a22] border border-[#324d67] hover:bg-[#1e2d3d] text-white text-sm font-medium">Google</button>
                   <button className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#111a22] border border-[#324d67] hover:bg-[#1e2d3d] text-white text-sm font-medium">GitHub</button>
                </div>
                <div className="text-center pt-2">
                   <p className="text-sm text-[#92adc9]">Zaten hesabın var mı? <Link to="/login" className="text-primary font-bold hover:underline">Giriş Yap</Link></p>
                </div>
             </div>
          </div>
          <div className="text-center">
             <Link to="/" className="text-[#92adc9] hover:text-white text-sm flex items-center justify-center gap-2"><span className="material-symbols-outlined text-[16px]">arrow_back</span> Ana Sayfaya Dön</Link>
          </div>
       </div>
    </div>
  );
};

export default Register;