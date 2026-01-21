
import React, { useState, useEffect } from 'react';
import { PageType, Conversation } from '../types';
import { getConversations } from '../services/messages';
import { MOCK_CONVERSATIONS } from '../constants';
import Navigation from '../components/Navigation';

interface MessageCenterProps {
  onSelectConversation: (conv: Conversation) => void;
  onNav: (page: PageType) => void;
}

const MessageCenter: React.FC<MessageCenterProps> = ({ onSelectConversation, onNav }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    setLoading(true);
    try {
      const data = await getConversations();
      setConversations(data.length > 0 ? data : MOCK_CONVERSATIONS);
    } catch (err) {
      console.error('Failed to load conversations:', err);
      setConversations(MOCK_CONVERSATIONS);
    } finally {
      setLoading(false);
    }
  };

  const filteredConversations = searchQuery
    ? conversations.filter(c => c.userName.includes(searchQuery) || c.lastMessage.includes(searchQuery))
    : conversations;

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark pb-24">
      <div className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4">
          <button className="p-2 -ml-2" onClick={() => onNav(PageType.HOME)}>
            <span className="material-symbols-outlined text-zinc-900 dark:text-white">arrow_back_ios_new</span>
          </button>
          <h1 className="flex-1 text-center text-lg font-bold text-zinc-900 dark:text-white mr-8">消息中心</h1>
        </div>

        {/* Search */}
        <div className="px-4 py-2">
          <div className="flex h-12 bg-zinc-100 dark:bg-zinc-800 rounded-xl items-center px-4 gap-3">
            <span className="material-symbols-outlined text-zinc-400">search</span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索聊天记录"
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4 p-4">
        {[
          { label: '系统通知', icon: 'notifications', count: 0 },
          { label: '互动消息', icon: 'favorite', count: 3 },
          { label: '申请进度', icon: 'assignment', count: 0 }
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-2 relative">
            <div className="size-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">{item.icon}</span>
            </div>
            <p className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300">{item.label}</p>
            {item.count > 0 && (
              <span className="absolute top-0 right-4 size-5 bg-red-500 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center text-white text-[10px] font-bold">
                {item.count}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 px-4 pb-2 flex justify-between items-center">
        <h3 className="text-zinc-900 dark:text-white text-lg font-bold">最近联系</h3>
        <button
          className="text-primary text-sm font-bold"
          onClick={loadConversations}
        >
          {loading ? '加载中...' : '全部已读'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
          </div>
        ) : filteredConversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
            <span className="material-symbols-outlined text-5xl mb-2">chat_bubble</span>
            <p>暂无消息</p>
          </div>
        ) : (
          filteredConversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => onSelectConversation(conv)}
              className="flex items-center gap-4 px-4 py-4 hover:bg-white dark:hover:bg-zinc-800 transition-colors cursor-pointer border-b border-zinc-50 dark:border-zinc-800/50"
            >
              <div className="relative shrink-0">
                <div
                  className="size-14 rounded-full bg-cover bg-center border border-zinc-100 dark:border-zinc-700 shadow-sm"
                  style={{ backgroundImage: `url("${conv.userAvatar}")` }}
                ></div>
                {conv.isOnline && (
                  <div className="absolute bottom-0 right-0 size-4 bg-green-500 rounded-full border-2 border-white dark:border-zinc-900"></div>
                )}
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-zinc-900 dark:text-white font-bold text-base truncate">{conv.userName}</p>
                  <p className="text-zinc-400 text-[10px]">{conv.time}</p>
                </div>
                <div className="flex justify-between items-center">
                  <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-primary font-medium' : 'text-zinc-500'}`}>
                    {conv.lastMessage}
                  </p>
                  {conv.unreadCount > 0 && (
                    <span className="size-5 bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Navigation activePage={PageType.MESSAGE_CENTER} onNav={onNav} />
    </div>
  );
};

export default MessageCenter;
