
import React, { useState } from 'react';
import { PageType } from '../types';
import { submitApplication, AdoptionFormData } from '../services/adoptions';
import Navigation from '../components/Navigation';

interface AdoptionFormProps {
  petId?: string;
  onBack: () => void;
  onNav: (page: PageType) => void;
}

const AdoptionForm: React.FC<AdoptionFormProps> = ({ petId, onBack, onNav }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    residenceType: '公寓/住宅',
    hasGarden: false,
    experience: '',
    motivation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.phone) {
      setError('请填写姓名和联系电话');
      return;
    }

    if (!petId) {
      setError('宠物信息丢失，请返回重试');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await submitApplication({
        petId,
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        residenceType: formData.residenceType,
        hasGarden: formData.hasGarden,
        experience: formData.experience,
        motivation: formData.motivation,
      });
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || '提交失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center px-6">
        <div className="size-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">申请已提交！</h1>
        <p className="text-zinc-500 text-center mb-8">我们会尽快审核您的申请，请留意消息通知。</p>
        <button
          onClick={() => onNav(PageType.HOME)}
          className="w-full h-14 bg-primary text-white font-bold rounded-2xl"
        >
          返回首页
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen pb-40">
      <div className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center p-4">
          <button onClick={onBack} className="p-2 -ml-2">
            <span className="material-symbols-outlined text-zinc-900 dark:text-white">arrow_back_ios_new</span>
          </button>
          <h1 className="flex-1 text-center text-lg font-bold text-zinc-900 dark:text-white mr-8">领养申请表</h1>
        </div>
      </div>

      <div className="p-4 space-y-8">
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Personal Info */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">个人资料</h2>
          </div>
          <div className="bg-white dark:bg-zinc-800 p-5 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-700 space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">姓名 *</label>
              <input
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="请输入您的真实姓名"
                className="w-full h-12 bg-zinc-50 dark:bg-zinc-900 border-none rounded-xl px-4 text-sm text-zinc-900 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">联系电话 *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="请输入您的手机号码"
                className="w-full h-12 bg-zinc-50 dark:bg-zinc-900 border-none rounded-xl px-4 text-sm text-zinc-900 dark:text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">居住城市</label>
              <div className="relative">
                <input
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="请输入居住城市"
                  className="w-full h-12 bg-zinc-50 dark:bg-zinc-900 border-none rounded-xl px-4 text-sm pr-10 text-zinc-900 dark:text-white"
                />
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-primary">location_on</span>
              </div>
            </div>
          </div>
        </section>

        {/* Environment */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">家庭环境</h2>
          </div>
          <div className="bg-white dark:bg-zinc-800 p-5 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-700 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">居住形式</p>
              <div className="grid grid-cols-2 gap-3">
                {['公寓/住宅', '别墅/排屋'].map((val) => (
                  <label key={val} className="relative flex items-center justify-center h-12 rounded-xl border-2 border-zinc-100 dark:border-zinc-700 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all">
                    <input
                      type="radio"
                      name="residence"
                      className="hidden"
                      checked={formData.residenceType === val}
                      onChange={() => handleInputChange('residenceType', val)}
                    />
                    <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">{val}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">是否有花园</p>
              <div className="grid grid-cols-2 gap-3">
                {[{ label: '是', value: true }, { label: '否', value: false }].map((opt) => (
                  <label key={opt.label} className="relative flex items-center justify-center h-12 rounded-xl border-2 border-zinc-100 dark:border-zinc-700 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5 transition-all">
                    <input
                      type="radio"
                      name="garden"
                      className="hidden"
                      checked={formData.hasGarden === opt.value}
                      onChange={() => handleInputChange('hasGarden', opt.value)}
                    />
                    <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">养宠经验</h2>
          </div>
          <div className="bg-white dark:bg-zinc-800 p-5 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-700">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1 mb-3 block">过往养宠经历</label>
            <textarea
              rows={4}
              value={formData.experience}
              onChange={(e) => handleInputChange('experience', e.target.value)}
              placeholder="请简述您过去的养宠经验，包括品种、时长等..."
              className="w-full bg-zinc-50 dark:bg-zinc-900 border-none rounded-xl p-4 text-sm text-zinc-900 dark:text-white resize-none"
            ></textarea>
          </div>
        </section>

        {/* Motivation */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">领养意向</h2>
          </div>
          <div className="bg-white dark:bg-zinc-800 p-5 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-700">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1 mb-3 block">为什么想领养它?</label>
            <textarea
              rows={4}
              value={formData.motivation}
              onChange={(e) => handleInputChange('motivation', e.target.value)}
              placeholder="请告诉我们您想领养它的初衷及未来的生活规划..."
              className="w-full bg-zinc-50 dark:bg-zinc-900 border-none rounded-xl p-4 text-sm text-zinc-900 dark:text-white resize-none"
            ></textarea>
          </div>
        </section>

        <div className="pt-4 pb-12">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full h-16 bg-primary text-white text-xl font-bold rounded-2xl shadow-xl shadow-primary/20 transition-transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading && <span className="material-symbols-outlined animate-spin">progress_activity</span>}
            提交申请
          </button>
          <p className="text-center text-xs text-zinc-400 mt-6">提交申请即代表您同意我们的 <span className="text-primary font-bold">《领养协议》</span></p>
        </div>
      </div>

      <Navigation activePage={PageType.ADOPTION_FORM} onNav={onNav} />
    </div>
  );
};

export default AdoptionForm;
