
import React, { useState, useEffect } from 'react';
import { Pet, PageType } from '../types';
import { getPets, PetFilters } from '../services/pets';
import { MOCK_PETS } from '../constants';
import Navigation from '../components/Navigation';

interface HomeProps {
  onSelectPet: (pet: Pet) => void;
  onNav: (page: PageType) => void;
}

const Home: React.FC<HomeProps> = ({ onSelectPet, onNav }) => {
  const [activeCategory, setActiveCategory] = useState<'全部' | '狗狗' | '猫咪'>('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categories = [
    { label: '全部' as const, icon: 'pets' },
    { label: '狗狗' as const, icon: 'pets' },
    { label: '猫咪' as const, icon: 'cruelty_free' }
  ];

  const loadPets = async () => {
    setLoading(true);
    setError(null);
    try {
      const filters: PetFilters = {
        category: activeCategory,
        search: searchQuery || undefined,
      };
      const data = await getPets(filters);
      setPets(data.length > 0 ? data : MOCK_PETS); // 如果没有数据，使用 mock 数据
    } catch (err: any) {
      console.error('Failed to load pets:', err);
      setError(err.message);
      setPets(MOCK_PETS); // 出错时使用 mock 数据
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPets();
  }, [activeCategory]);

  const handleSearch = () => {
    loadPets();
  };

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 pt-6 justify-between">
          <div className="flex items-center gap-3">
            <div
              className="size-12 rounded-full border-2 border-primary bg-cover bg-center"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC2577qUMF6ntw4aPa8vAQIYlzDcxMGiKV5QM275bwQOE16Z0Zu3UPD7XZSDIR_47BAcBjz3cSEACWUHlMYnjka-hFPJ4l84P23jhxm79ExkxfsJyFLzQMJjqqr5g1_BSFXwml3rLoHz5cxZ5prKEcvoAl-wxa8pM8JTZj1Iyyr6viz1DcmXDJLkQbSnbvMAXqOH7_XjhlboWRk0R5zlI1XqSREH941sxrEzja5OK5rXUm9j70S2Zu-x9snpWyk6TD6vODQmsSOPFo")' }}
            ></div>
            <div>
              <p className="text-zinc-900 dark:text-white text-lg font-bold leading-none">早上好，莎莎！</p>
              <p className="text-zinc-500 text-xs mt-1">寻找您的新家人</p>
            </div>
          </div>
          <button className="size-12 rounded-2xl bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700 flex items-center justify-center relative">
            <span className="material-symbols-outlined text-zinc-600 dark:text-zinc-300">notifications</span>
            <span className="absolute top-3 right-3 size-2 bg-red-500 rounded-full border-2 border-white dark:border-zinc-800"></span>
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-2">
          <div className="flex h-14 bg-white dark:bg-zinc-800 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700 overflow-hidden items-center px-4 gap-3">
            <span className="material-symbols-outlined text-primary">search</span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="寻找您的新家人"
              className="flex-1 bg-transparent border-none focus:ring-0 text-zinc-900 dark:text-white"
            />
            <button
              onClick={handleSearch}
              className="p-2 bg-primary/10 text-primary rounded-xl"
            >
              <span className="material-symbols-outlined text-xl">tune</span>
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-4 p-4 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.label}
            onClick={() => setActiveCategory(cat.label)}
            className="flex flex-col items-center gap-2 shrink-0 group"
          >
            <div className={`size-16 rounded-2xl flex items-center justify-center transition-all ${activeCategory === cat.label
                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                : 'bg-white dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500'
              }`}>
              <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
            </div>
            <p className={`text-xs font-bold ${activeCategory === cat.label ? 'text-primary' : 'text-zinc-500'}`}>{cat.label}</p>
          </button>
        ))}
      </div>

      {/* Main List */}
      <div className="flex-1">
        <div className="flex items-center justify-between px-4 py-4">
          <h3 className="text-zinc-900 dark:text-white text-xl font-bold">附近的宠物</h3>
          <button className="text-primary text-sm font-bold" onClick={loadPets}>
            {loading ? '加载中...' : '刷新'}
          </button>
        </div>

        {error && (
          <div className="mx-4 mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl text-yellow-600 dark:text-yellow-400 text-sm">
            加载失败，显示示例数据
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 px-4">
            {pets.map((pet) => (
              <div
                key={pet.id}
                onClick={() => onSelectPet(pet)}
                className="flex flex-col gap-3 group cursor-pointer"
              >
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-sm">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url("${pet.image}")` }}
                  ></div>
                  <div className="absolute top-3 right-3 z-10 size-9 bg-white/80 dark:bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center">
                    <span className={`material-symbols-outlined text-xl ${pet.id === 'p1' ? 'text-red-500 material-symbols-fill' : 'text-zinc-400'}`}>favorite</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-3 py-1 bg-primary/90 backdrop-blur-md rounded-xl">
                    <p className="text-white text-[10px] font-bold">{pet.tags[0] || '待领养'}</p>
                  </div>
                </div>
                <div className="px-1">
                  <p className="text-zinc-900 dark:text-white font-bold text-base leading-tight">名字: {pet.name}</p>
                  <div className="flex flex-col gap-0.5 mt-1">
                    <p className="text-zinc-500 text-xs">品种: {pet.breed}</p>
                    <p className="text-zinc-500 text-xs">距离: {pet.distance}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Navigation activePage={PageType.HOME} onNav={onNav} />
    </div>
  );
};

export default Home;
