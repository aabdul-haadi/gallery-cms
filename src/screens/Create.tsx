import { useState } from 'react';
import { Send, CheckCircle2, Facebook, Instagram, Youtube, Music, CloudUpload, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Create() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['Instagram', 'Facebook']);
  const [text, setText] = useState('');
  const [isPosted, setIsPosted] = useState(false);
  const { language, isRTL } = useLanguage();

  const t = {
    en: {
      title: 'New Campaign',
      desc: 'Create and sync across your digital galleries.',
      captionLabel: 'Captions & Narrative',
      placeholder: 'Type your narrative here...',
      addMedia: 'Add Media',
      dropMedia: 'Drop images or browse assets',
      preview: 'Mobile Preview',
      channels: 'Target Channels',
      scheduled: 'Scheduled Time',
      postNow: 'Post Now',
      visibility: 'Visibility',
      public: 'Public',
      publish: 'Publish Content',
      success: 'Campaign published successfully!'
    },
    ar: {
      title: 'حملة جديدة',
      desc: 'أنشئ ونسق عبر معارضك الرقمية.',
      captionLabel: 'التسميات التوضيحية والسرد',
      placeholder: 'اكتب سردك هنا...',
      addMedia: 'إضافة وسائط',
      dropMedia: 'أسقط الصور أو تصفح الأصول',
      preview: 'معاينة الهاتف',
      channels: 'القنوات المستهدفة',
      scheduled: 'الوقت المجدول',
      postNow: 'انشر الآن',
      visibility: 'الظهور',
      public: 'عام',
      publish: 'نشر المحتوى',
      success: 'تم نشر الحملة بنجاح!'
    }
  }[language];

  const platforms = [
    { id: 'Instagram', icon: Instagram, color: 'text-pink-600', bg: 'bg-pink-50' },
    { id: 'Facebook', icon: Facebook, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'TikTok', icon: Music, color: 'text-black', bg: 'bg-gray-100' },
    { id: 'YouTube', icon: Youtube, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  const togglePlatform = (p: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(p) 
        ? prev.filter(item => item !== p) 
        : [...prev, p]
    );
  };

  const handlePost = () => {
    if (!text || selectedPlatforms.length === 0) return;
    setIsPosted(true);
    setTimeout(() => setIsPosted(false), 5000);
  };

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-grow flex flex-col items-center px-4 pt-20 pb-32 bg-surface"
    >
      <div className="max-w-xl w-full space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">{t.title}</h1>
          <p className="text-on-surface-variant font-medium">{t.desc}</p>
        </div>

        {/* Captions & Narrative Card */}
        <div className="bg-white rounded-3xl p-6 border border-surface-container-high shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-black uppercase tracking-widest text-outline">{t.captionLabel}</label>
            <span className="text-[10px] font-bold text-outline-variant">{text.length}/2200</span>
          </div>
          <div className="bg-surface-container-lowest rounded-2xl border border-surface-container-high p-4 min-h-[140px]">
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.placeholder}
              className="w-full h-full bg-transparent border-none focus:ring-0 text-sm placeholder:text-outline-variant resize-none outline-none leading-relaxed"
            />
          </div>
        </div>

        {/* Add Media Card */}
        <div className="bg-white rounded-3xl p-4 border-2 border-dashed border-surface-container-high flex flex-col items-center justify-center py-10 space-y-3 cursor-pointer hover:bg-surface-container-lowest transition-colors">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
            <CloudUpload className="w-6 h-6" />
          </div>
          <div className="text-center">
            <p className="font-bold text-on-surface">{t.addMedia}</p>
            <p className="text-xs text-on-surface-variant">{t.dropMedia}</p>
          </div>
        </div>

        {/* Mobile Preview Card */}
        <div className="bg-white rounded-3xl border border-surface-container-high shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-surface-container-high flex justify-between items-center">
            <label className="text-[10px] font-black uppercase tracking-widest text-outline">{t.preview}</label>
            <MoreHorizontal className="w-4 h-4 text-outline-variant" />
          </div>
          <div className="p-6 bg-surface-container-low">
            <div className="aspect-[4/3] bg-surface-container-high rounded-2xl flex flex-col items-center justify-center p-8 space-y-4">
              <div className="w-full h-2 bg-surface-container-low rounded-full opacity-50"></div>
              <div className="w-3/4 h-2 bg-surface-container-low rounded-full opacity-50"></div>
            </div>
          </div>
        </div>

        {/* Target Channels Card */}
        <div className="bg-white rounded-3xl p-6 border border-surface-container-high shadow-sm space-y-6">
          <h2 className="text-sm font-bold text-on-surface">{t.channels}</h2>
          <div className="grid grid-cols-2 gap-4">
            {platforms.map((p) => {
              const isSelected = selectedPlatforms.includes(p.id);
              const Icon = p.icon;
              return (
                <button 
                  key={p.id}
                  onClick={() => togglePlatform(p.id)}
                  className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all ${
                    isSelected 
                      ? 'bg-primary/10 border-primary text-primary' 
                      : 'bg-white border-surface-container-high text-on-surface-variant hover:border-outline-variant'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-pink-600' : ''}`} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{p.id}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 space-y-4 border-t border-surface-container-high">
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-on-surface-variant">{t.scheduled}</span>
              <button className="text-xs font-bold text-primary hover:underline">{t.postNow}</button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-medium text-on-surface-variant">{t.visibility}</span>
              <span className="text-xs font-black text-on-surface">{t.public}</span>
            </div>
          </div>

          <button 
            onClick={handlePost}
            disabled={!text || selectedPlatforms.length === 0}
            className={`w-full py-4 bg-primary text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 ${(!text || selectedPlatforms.length === 0) ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:bg-primary-dim shadow-lg shadow-primary/20'}`}
          >
            <span className="text-sm">{t.publish}</span>
            <Send className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Success Message */}
        <AnimatePresence>
          {isPosted && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-4 bg-green-50 border border-green-100 rounded-2xl flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <p className="text-sm font-bold text-green-800">{t.success}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
