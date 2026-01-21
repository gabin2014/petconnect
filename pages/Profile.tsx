
import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { getCurrentUser, signOut, getUserStats, AuthUser } from '../services/auth';
import { getMyApplications, AdoptionApplication } from '../services/adoptions';
import { MOCK_USER } from '../constants';
import Navigation from '../components/Navigation';

interface ProfileProps {
  onNav: (page: PageType) => void;
}

const Profile: React.FC<ProfileProps> = ({ onNav }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [stats, setStats] = useState({ favorites: 0, following: 0, footprints: 0 });
  const [applications, setApplications] = useState<AdoptionApplication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    setLoading(true);
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);

      if (currentUser) {
        const [userStats, apps] = await Promise.all([
          getUserStats(currentUser.id),
          getMyApplications(),
        ]);
        setStats(userStats);
        setApplications(apps);
      }
    } catch (err) {
      console.error('Failed to load user data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      onNav(PageType.LOGIN);
    } catch (err) {
      console.error('Failed to sign out:', err);
    }
  };

  const pendingCount = applications.filter(a => a.status === 'pending').length;

  const managementItems = [
    { label: '我的领养申请', icon: 'assignment', badge: pendingCount > 0 ? `${pendingCount}项处理中` : undefined },
    { label: '我发布的送养', icon: 'pets' },
    { label: '领养协议管理', icon: 'gavel' },
    { label: '志愿者认证', icon: 'volunteer_activism' }
  ];

  const settingItems = [
    { label: '通知设置', icon: 'notifications' },
    { label: '帮助与反馈', icon: 'help' },
    { label: '关于我们', icon: 'info' }
  ];

  const displayUser = user?.profile || MOCK_USER;
  const displayStats = user ? stats : MOCK_USER.stats;

  return (
    <div className="flex flex-col min-h-screen pb-24">
      <div className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4">
          <span className="material-symbols-outlined text-2xl">settings</span>
          <h1 className="flex-1 text-center text-lg font-bold">个人中心</h1>
          <button className="size-12 flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl">share</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
        </div>
      ) : (
        <>
          {/* User Info */}
          <div className="px-5 py-6 flex items-center gap-5">
            <div
              className="size-24 rounded-3xl bg-cover bg-center border-4 border-white dark:border-zinc-800 shadow-xl"
              style={{ backgroundImage: `url("${displayUser.avatar || 'https://via.placeholder.com/96'}")` }}
            ></div>
            <div className="flex-1 flex flex-col gap-1">
              <h2 className="text-2xl font-black tracking-tight">{displayUser.username || user?.email || '用户'}</h2>
              {(displayUser as any).is_verified && (
                <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full w-fit">
                  <span className="material-symbols-outlined text-sm font-bold material-symbols-fill">verified_user</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">实名认证</span>
                </div>
              )}
            </div>
            <button className="px-4 h-10 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-100 dark:border-zinc-700 text-xs font-bold shadow-sm">
              编辑资料
            </button>
          </div>

          {/* Stats */}
          <div className="px-5 mb-8">
            <div className="bg-white dark:bg-zinc-800 rounded-3xl p-5 shadow-sm flex divide-x divide-zinc-100 dark:divide-zinc-700 border border-zinc-50 dark:border-zinc-800">
              <div className="flex-1 flex flex-col items-center">
                <span className="text-xl font-black">{displayStats.favorites}</span>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">我的收藏</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <span className="text-xl font-black">{displayStats.following}</span>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">关注中</span>
              </div>
              <div className="flex-1 flex flex-col items-center">
                <span className="text-xl font-black">{displayStats.footprints}</span>
                <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">我的足迹</span>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="px-5 space-y-8">
            <section>
              <h3 className="text-lg font-black mb-4 px-1">领养管理</h3>
              <div className="bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-sm border border-zinc-50 dark:border-zinc-800">
                {managementItems.map((item, i) => (
                  <div key={item.label}>
                    <div className="flex items-center gap-4 px-5 py-5 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors cursor-pointer group">
                      <div className="size-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                      </div>
                      <div className="flex-1 flex items-center justify-between">
                        <p className="text-base font-bold text-zinc-800 dark:text-zinc-200">{item.label}</p>
                        <div className="flex items-center gap-2">
                          {item.badge && <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-lg">{item.badge}</span>}
                          <span className="material-symbols-outlined text-zinc-300 text-xl">chevron_right</span>
                        </div>
                      </div>
                    </div>
                    {i < managementItems.length - 1 && <div className="h-px mx-5 bg-zinc-50 dark:bg-zinc-700/50"></div>}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-lg font-black mb-4 px-1">通用设置</h3>
              <div className="bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-sm border border-zinc-50 dark:border-zinc-800">
                {settingItems.map((item, i) => (
                  <div key={item.label}>
                    <div className="flex items-center gap-4 px-5 py-5 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors cursor-pointer group">
                      <div className="size-11 rounded-2xl bg-zinc-100 dark:bg-zinc-700 text-zinc-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                      </div>
                      <div className="flex-1 flex items-center justify-between">
                        <p className="text-base font-bold text-zinc-800 dark:text-zinc-200">{item.label}</p>
                        <span className="material-symbols-outlined text-zinc-300 text-xl">chevron_right</span>
                      </div>
                    </div>
                    {i < settingItems.length - 1 && <div className="h-px mx-5 bg-zinc-50 dark:bg-zinc-700/50"></div>}
                  </div>
                ))}
              </div>
            </section>

            {/* Logout Button */}
            {user && (
              <section className="pb-8">
                <button
                  onClick={handleLogout}
                  className="w-full h-14 bg-red-50 dark:bg-red-900/20 text-red-500 font-bold rounded-2xl border border-red-100 dark:border-red-900"
                >
                  退出登录
                </button>
              </section>
            )}
          </div>
        </>
      )}

      <Navigation activePage={PageType.PROFILE} onNav={onNav} />
    </div>
  );
};

export default Profile;
