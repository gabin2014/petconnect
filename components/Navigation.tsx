
import React from 'react';
import { PageType } from '../types';

interface NavigationProps {
  activePage: PageType;
  onNav: (page: PageType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activePage, onNav }) => {
  const items = [
    { type: PageType.HOME, icon: 'home', label: '首页' },
    { type: PageType.MESSAGE_CENTER, icon: 'chat_bubble', label: '消息' },
    { type: PageType.HOME, icon: 'explore', label: '广场' }, // Placeholder for explore
    { type: PageType.PROFILE, icon: 'person', label: '我的' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-t border-gray-100 dark:border-gray-800 px-6 pb-8 pt-3 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between items-center max-w-[480px] mx-auto">
        {items.map((item) => {
          const isActive = activePage === item.type;
          return (
            <button
              key={item.label}
              onClick={() => onNav(item.type)}
              className={`flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500'
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${isActive ? 'material-symbols-fill' : ''}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;
