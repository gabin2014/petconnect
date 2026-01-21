
import React from 'react';

interface SplashProps {
  onNext: () => void;
  onLogin: () => void;
}

const Splash: React.FC<SplashProps> = ({ onNext, onLogin }) => {
  return (
    <div className="relative flex flex-col min-h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Decorative Paw Patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#39E079 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="flex flex-col items-center pt-20 pb-4 relative z-10">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/30">
          <span className="material-symbols-outlined text-white text-4xl">pets</span>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-sm material-symbols-fill">favorite</span>
          <span className="text-sm font-bold tracking-widest text-zinc-600 dark:text-zinc-300 uppercase">PetConnect</span>
        </div>
      </div>

      <div className="flex grow items-center justify-center p-8 relative z-10">
        <div className="relative w-full max-w-[340px] aspect-square">
          <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl scale-125"></div>
          <div 
            className="relative w-full h-full bg-center bg-no-repeat bg-contain" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBPNiWn4h04-NK2iptC1dvhuxGo6NBsMalFAm577mKItQDUDIPWZwQ6LGrPHvsZs7uBTr_tFifrVm2A-X0Qax0bq--fHvbdlM0h-zJJHglzjToO444qM0LfqsNWXfS1jYi5uaogg7uECnEahNZR_mFWnxB_pBEVKHxCzvwzGGUtdiZH9EhSx7C_fyGItmx6kVHGQ3Eh_eJFJUBUMhmLScYyRks7RIPueLqX5ddR7BK3UW1dp99mwjrpgpxvxHDZvYZ27ZlT0aqiCt8")' }}
          ></div>
        </div>
      </div>

      <div className="relative z-10 px-8 pb-20 flex flex-col items-center">
        <h1 className="text-zinc-900 dark:text-white text-3xl font-bold leading-tight text-center pb-4">
          遇见你的新家人
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg text-center max-w-[280px]">
          为每一个流浪的灵魂找到温暖的家
        </p>
        
        <div className="w-full mt-12 space-y-6">
          <button 
            onClick={onNext}
            className="w-full h-16 bg-primary text-white text-xl font-bold rounded-2xl shadow-2xl shadow-primary/40 transition-transform active:scale-95 flex items-center justify-center gap-3"
          >
            <span>开启领养之旅</span>
            <span className="material-symbols-outlined">arrow_forward_ios</span>
          </button>
          
          <div className="flex justify-center">
            <p className="text-zinc-500 dark:text-zinc-400">
              已有账号？ 
              <button onClick={onLogin} className="text-primary font-bold ml-1 hover:underline">登录/注册</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Splash;
