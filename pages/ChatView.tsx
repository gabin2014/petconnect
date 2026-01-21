
import React, { useState, useEffect, useRef } from 'react';
import { Conversation, Message } from '../types';
import { getMessages, sendMessage, subscribeToMessages } from '../services/messages';

interface ChatViewProps {
  conversation: Conversation;
  onBack: () => void;
}

const ChatView: React.FC<ChatViewProps> = ({ conversation, onBack }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages();

    // 订阅实时消息
    const unsubscribe = subscribeToMessages(conversation.id, (newMessage) => {
      setMessages(prev => [...prev, newMessage]);
    });

    return () => {
      unsubscribe();
    };
  }, [conversation.id]);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages]);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const data = await getMessages(conversation.id);
      if (data.length > 0) {
        setMessages(data);
      } else {
        // 使用默认消息
        setMessages([
          { id: 'm1', senderId: conversation.userId, text: '你好，豆豆目前的身体状况非常健康，疫苗也打齐了。', timestamp: new Date().toISOString(), isMe: false },
          { id: 'm2', senderId: 'me', text: '太好了！请问本周末可以去现场看看它吗？', timestamp: new Date().toISOString(), isMe: true }
        ]);
      }
    } catch (err) {
      console.error('Failed to load messages:', err);
      // 使用默认消息
      setMessages([
        { id: 'm1', senderId: conversation.userId, text: '你好，豆豆目前的身体状况非常健康，疫苗也打齐了。', timestamp: new Date().toISOString(), isMe: false },
        { id: 'm2', senderId: 'me', text: '太好了！请问本周末可以去现场看看它吗？', timestamp: new Date().toISOString(), isMe: true }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!inputText.trim() || sending) return;

    const text = inputText.trim();
    setInputText('');
    setSending(true);

    // 乐观更新
    const optimisticMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text,
      timestamp: new Date().toISOString(),
      isMe: true,
    };
    setMessages(prev => [...prev, optimisticMessage]);

    try {
      await sendMessage(conversation.id, text);
    } catch (err) {
      console.error('Failed to send message:', err);
      // 消息发送失败，保留显示（实际应用中可以添加重试机制）
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark">
      {/* Chat Header */}
      <div className="sticky top-0 z-30 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl border-b border-zinc-100 dark:border-zinc-800 p-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-1 -ml-1 text-zinc-900 dark:text-white">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-1">
              <h2 className="text-base font-bold text-zinc-900 dark:text-white truncate">{conversation.userName}</h2>
              <span className="material-symbols-outlined text-blue-500 text-sm material-symbols-fill">verified</span>
            </div>
            <span className={`text-[10px] font-bold ${conversation.isOnline ? 'text-green-500' : 'text-zinc-400'}`}>
              {conversation.isOnline ? '在线' : '离线'}
            </span>
          </div>
          <button className="size-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined">call</span>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
          </div>
        ) : (
          <>
            <p className="text-zinc-400 text-[10px] text-center uppercase tracking-widest font-bold">今天</p>

            {/* Pet Card Context */}
            <div className="flex justify-center">
              <div className="w-full max-w-[320px] bg-white dark:bg-zinc-800 p-3 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-700 flex items-center gap-4">
                <div
                  className="size-16 bg-cover bg-center rounded-xl shrink-0"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCZcNK-JCxx1BKbEUnj8Cms_U5rXSfDrSsWVm68c4yHM0ATTL4qjR9LjZgajSZK1PsiKEGQEDscP6EU2lD9eEyNY4fNkWy_v4VCEA9ryiVlLsUkA6xpR7Do0584lQWUSJEC-oaRj6PnvtVYprGl7ducmbrNv0iYVstRbGrydUQVc8ccuxgdc3f6b9oM7pI6YTe_sIT5WcFAYUwlzG-7ZgaWS1mHxAfYK2AlOzuvmYQuEioQLEOvGOZKK1efRT5Uk_lb-1ZVY6a9e4Y")' }}
                ></div>
                <div className="flex-1 flex flex-col gap-1 overflow-hidden">
                  <p className="text-sm font-bold text-zinc-900 dark:text-white">豆豆</p>
                  <p className="text-zinc-500 text-[10px]">2岁 | 黄金猎犬 | 待领养</p>
                  <button className="mt-1 h-7 px-3 bg-primary/10 text-primary rounded-lg text-[10px] font-bold w-fit">查看详情</button>
                </div>
              </div>
            </div>

            {messages.map((m) => (
              <div key={m.id} className={`flex items-start gap-3 ${m.isMe ? 'flex-row-reverse' : ''}`}>
                <div
                  className="size-10 rounded-full bg-cover bg-center shrink-0 border border-zinc-100 dark:border-zinc-700"
                  style={{ backgroundImage: `url("${m.isMe ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmrfwzdzlXJPuEKKVgQKcEGkqziEJTP-SMA027pQq0VB5HkSEEM0w5CEScCCGU5TL0i1N7IHLvbKGJ7NC3N1Ecq4YyRJ4YdeSEzRvgVkYzcdPwEajVAojsAtjW3F_i1LVd7TCNwaPtBBW4J1LuzF8tGXy8pBIGXfLizJyjjRI8JMlgrwCpSSXpfO5oUxsPrsrs5o4M4VxzjdYb6uIfCC6M6aF4JTJy8IPTQtrFEE6X6gvVNyuqXrDSLnnAEib3QkOZCKuDnkLPEhQ' : conversation.userAvatar}")` }}
                ></div>
                <div className={`flex flex-col gap-1 ${m.isMe ? 'items-end' : ''}`}>
                  <p className="text-[10px] text-zinc-400 font-bold px-1">{m.isMe ? '我' : conversation.userName}</p>
                  <div className={`max-w-[260px] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${m.isMe
                      ? 'bg-primary text-white rounded-tr-none'
                      : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 border border-zinc-100 dark:border-zinc-700 rounded-tl-none'
                    }`}>
                    {m.text}
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Quick Replies */}
      <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar">
        {['询问地址', '预约时间', '领养流程'].map((text) => (
          <button
            key={text}
            onClick={() => setInputText(text)}
            className="whitespace-nowrap px-4 py-2 bg-white dark:bg-zinc-800 rounded-full border border-zinc-100 dark:border-zinc-700 text-xs font-bold text-zinc-500"
          >
            {text}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="bg-white dark:bg-zinc-900 p-4 pb-10 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-3">
        <button className="text-zinc-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-2xl">add_circle</span>
        </button>
        <div className="flex-1 relative flex items-center">
          <input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="输入消息..."
            className="w-full h-12 bg-zinc-100 dark:bg-zinc-800 border-none rounded-full px-5 pr-12 text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary/20"
          />
          <button className="absolute right-3 text-zinc-400">
            <span className="material-symbols-outlined">mood</span>
          </button>
        </div>
        <button
          onClick={handleSend}
          disabled={sending || !inputText.trim()}
          className="size-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transition-all active:scale-95 disabled:opacity-50"
        >
          <span className="material-symbols-outlined">{sending ? 'pending' : 'send'}</span>
        </button>
      </div>
    </div>
  );
};

export default ChatView;
