
import React, { useState } from 'react';
import { signIn, signUp } from '../services/auth';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      setError('请填写邮箱和密码');
      return;
    }
    if (mode === 'signup' && !username) {
      setError('请填写用户名');
      return;
    }
    if (!agreed) {
      setError('请先同意用户协议和隐私政策');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (mode === 'login') {
        await signIn(email, password);
      } else {
        await signUp(email, password, username);
      }
      onLogin();
    } catch (err: any) {
      setError(err.message || '操作失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-900 px-6 relative overflow-hidden">
      {/* Top Decorative Paws */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-5 pointer-events-none">
        <span className="material-symbols-outlined text-primary text-[120px]">pets</span>
      </div>

      <div className="pt-20 pb-10 flex flex-col items-center">
        <div className="w-24 h-24 bg-primary/10 rounded-3xl flex items-center justify-center mb-6 shadow-sm">
          <span className="material-symbols-outlined text-primary text-5xl material-symbols-fill">favorite</span>
        </div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">萌宠领养</h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-2">寻找陪伴你一生的毛孩子</p>
      </div>

      <div className="flex grow flex-col">
        {/* Segmented Control */}
        <div className="bg-zinc-100 dark:bg-zinc-800 p-1 rounded-2xl flex h-14 mb-8">
          <button
            onClick={() => { setMode('login'); setError(null); }}
            className={`flex-1 rounded-xl font-bold transition-all ${mode === 'login' ? 'bg-white dark:bg-zinc-700 text-primary shadow-sm' : 'text-zinc-400'}`}
          >
            登录
          </button>
          <button
            onClick={() => { setMode('signup'); setError(null); }}
            className={`flex-1 rounded-xl font-bold transition-all ${mode === 'signup' ? 'bg-white dark:bg-zinc-700 text-primary shadow-sm' : 'text-zinc-400'}`}
          >
            注册
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-6">
          {mode === 'signup' && (
            <div className="space-y-2">
              <label className="text-zinc-800 dark:text-zinc-200 font-bold ml-1">用户名</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名"
                className="w-full h-14 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          )}

          <div className="space-y-2">
            <label className="text-zinc-800 dark:text-zinc-200 font-bold ml-1">邮箱</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="请输入邮箱地址"
              className="w-full h-14 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-800 dark:text-zinc-200 font-bold ml-1">密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'signup' ? '请设置密码（至少6位）' : '请输入密码'}
              className="w-full h-14 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full h-16 bg-primary text-white text-xl font-bold rounded-2xl shadow-xl shadow-primary/20 mt-4 transition-transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && (
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
            )}
            {mode === 'login' ? '立即登录' : '立即注册'}
          </button>
        </div>

        <div className="flex items-center gap-4 py-12">
          <div className="h-px bg-zinc-200 dark:bg-zinc-700 flex-1"></div>
          <span className="text-zinc-400 text-xs font-bold uppercase tracking-widest">其他登录方式</span>
          <div className="h-px bg-zinc-200 dark:bg-zinc-700 flex-1"></div>
        </div>

        <div className="flex justify-center gap-10">
          <button className="w-16 h-16 rounded-full border border-zinc-100 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-50 transition-colors">
            <img src="https://img.icons8.com/color/48/000000/weixing.png" className="w-8 h-8" alt="WeChat" />
          </button>
          <button className="w-16 h-16 rounded-full border border-zinc-100 dark:border-zinc-800 flex items-center justify-center hover:bg-zinc-50 transition-colors">
            <img src="https://img.icons8.com/ios-filled/50/000000/mac-os.png" className="w-8 h-8 dark:invert" alt="Apple" />
          </button>
        </div>
      </div>

      <div className="py-10">
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 rounded text-primary focus:ring-primary border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
          />
          <p className="text-xs text-zinc-400 dark:text-zinc-500 leading-relaxed">
            我已阅读并同意 <span className="text-primary font-bold">用户协议</span> 和 <span className="text-primary font-bold">隐私政策</span>。未注册邮箱验证后将自动创建新账号。
          </p>
        </label>
      </div>
    </div>
  );
};

export default Login;
