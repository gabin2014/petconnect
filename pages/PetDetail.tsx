
import React from 'react';
import { Pet, PageType } from '../types';
import Navigation from '../components/Navigation';

interface PetDetailProps {
  pet: Pet;
  onBack: () => void;
  onApply: () => void;
  onNav: (page: PageType) => void;
}

const PetDetail: React.FC<PetDetailProps> = ({ pet, onBack, onApply, onNav }) => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      {/* 顶部悬浮返回键 */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-transparent pointer-events-none">
        <button 
          onClick={onBack}
          className="size-12 rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-md flex items-center justify-center pointer-events-auto shadow-sm"
        >
          <span className="material-symbols-outlined text-zinc-900 dark:text-white">arrow_back_ios_new</span>
        </button>
        <button className="size-12 rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-md flex items-center justify-center pointer-events-auto shadow-sm">
          <span className="material-symbols-outlined text-zinc-900 dark:text-white">share</span>
        </button>
      </div>

      {/* 主体内容，增加底部内边距以容纳两个底部条 */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-[180px]">
        {/* 宠物大图 */}
        <div 
          className="w-full aspect-square bg-cover bg-center relative"
          style={{ backgroundImage: `url("${pet.image}")` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="absolute -bottom-8 right-8 z-10 flex flex-col items-center gap-1">
            <button className="size-16 rounded-full bg-white dark:bg-zinc-800 shadow-2xl flex items-center justify-center text-red-500">
              <span className="material-symbols-outlined text-[32px] material-symbols-fill">favorite</span>
            </button>
            <span className="text-[10px] font-bold text-zinc-500">收藏</span>
          </div>
        </div>

        {/* 详细文字内容 */}
        <div className="px-6 pt-12">
          <div className="flex flex-col gap-1 mb-8">
            <div className="flex items-center gap-2">
              <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">{pet.name}</h1>
              <span className="material-symbols-outlined text-blue-500 text-2xl material-symbols-fill">verified</span>
            </div>
            <div className="flex items-center text-secondary dark:text-primary/70">
              <span className="material-symbols-outlined text-sm mr-1">location_on</span>
              <p className="text-sm font-medium">{pet.location} (距离{pet.distance})</p>
            </div>
          </div>

          {/* 属性卡片 */}
          <div className="grid grid-cols-3 gap-3 mb-10">
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-primary/10 border border-primary/20">
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest">年龄</span>
              <span className="text-xl font-bold mt-1 text-zinc-900 dark:text-white">{pet.age}</span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-primary/10 border border-primary/20">
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest">性别</span>
              <span className="text-xl font-bold mt-1 text-zinc-900 dark:text-white">{pet.gender}</span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-primary/10 border border-primary/20">
              <span className="text-[10px] text-primary font-bold uppercase tracking-widest">体重</span>
              <span className="text-xl font-bold mt-1 text-zinc-900 dark:text-white">{pet.weight}</span>
            </div>
          </div>

          <section className="mb-10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
              <span className="material-symbols-outlined text-primary">mood</span>
              性格特点
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-base">{pet.description}</p>
          </section>

          <section className="mb-10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
              <span className="material-symbols-outlined text-primary">medical_services</span>
              基本信息
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: '疫苗已齐', status: pet.isVaccinated },
                { label: '已做绝育', status: pet.isNeutered },
                { label: '芯片已植', status: pet.hasChip },
                { label: '定期驱虫', status: pet.isDewormed }
              ].map((info) => (
                <div key={info.label} className="flex items-center gap-3 p-3 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-100 dark:border-zinc-700">
                  <span className={`material-symbols-outlined text-xl ${info.status ? 'text-primary' : 'text-zinc-300'}`}>
                    {info.status ? 'check_circle' : 'cancel'}
                  </span>
                  <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">{info.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white">
              <span className="material-symbols-outlined text-primary">assignment_turned_in</span>
              领养要求
            </h3>
            <ul className="space-y-3">
              {['需要一个安全的生活环境。', '领养人需有稳定收入，能负担日常开销。', '接受不定期的回访（视频或照片）。'].map((req, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="size-2 rounded-full bg-primary mt-2 shrink-0"></span>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">{req}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* 固定在底部的操作区域（在导航栏上方） */}
      <div className="fixed bottom-[88px] left-0 right-0 z-[55] px-4 py-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border-t border-zinc-100 dark:border-zinc-800 shadow-[0_-10px_25px_rgba(0,0,0,0.05)]">
        <div className="max-w-[480px] mx-auto flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">领养费</span>
            <span className="text-2xl font-black text-primary">免费</span>
          </div>
          <button 
            onClick={onApply}
            className="flex-1 h-16 bg-primary text-white text-xl font-bold rounded-2xl shadow-xl shadow-primary/30 active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <span>提交领养申请</span>
            <span className="material-symbols-outlined text-2xl">send</span>
          </button>
        </div>
      </div>

      {/* 底部导航栏 */}
      <Navigation activePage={PageType.HOME} onNav={onNav} />
    </div>
  );
};

export default PetDetail;
