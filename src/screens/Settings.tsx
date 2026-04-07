import { Search, PlusCircle, Globe, Youtube, Facebook, Instagram, Music, User, Shield, Settings as SettingsIcon, HelpCircle, LogOut, Camera, Mail, MapPin, Calendar, Edit3, Moon, Sun, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, isRTL } = useLanguage();

  const t = {
    en: {
      profile: 'Profile',
      editProfile: 'Edit Profile',
      proCreator: 'Pro Creator',
      bio: 'Digital artist & content strategist based in the Middle East. Specialized in high-end visual storytelling and digital asset management.',
      location: 'Abu Dhabi, UAE',
      joined: 'Joined March 2024',
      accountIntegration: 'Account Integration',
      integrationDesc: 'Manage external publishing channels and content sources.',
      appearance: 'Appearance',
      appearanceDesc: 'Switch between light and dark modes.',
      light: 'Light',
      dark: 'Dark',
      preferences: 'Preferences',
      prefDesc: 'Manage your app experience.',
      language: 'Language',
      privacy: 'Privacy',
      logout: 'Logout Account',
      connect: 'Connect',
      unlink: 'Unlink',
      linked: 'Linked',
      offline: 'Offline'
    },
    ar: {
      profile: 'الملف الشخصي',
      editProfile: 'تعديل الملف',
      proCreator: 'منشئ محترف',
      bio: 'فنان رقمي ومخطط محتوى مقيم في الشرق الأوسط. متخصص في السرد البصري الراقي وإدارة الأصول الرقمية.',
      location: 'أبو ظبي، الإمارات',
      joined: 'انضم في مارس 2024',
      accountIntegration: 'ربط الحسابات',
      integrationDesc: 'إدارة قنوات النشر الخارجية ومصادر المحتوى.',
      appearance: 'المظهر',
      appearanceDesc: 'التنقل بين الوضع الفاتح والداكن.',
      light: 'فاتح',
      dark: 'داكن',
      preferences: 'التفضيلات',
      prefDesc: 'إدارة تجربة التطبيق الخاصة بك.',
      language: 'اللغة',
      privacy: 'الخصوصية',
      logout: 'تسجيل الخروج',
      connect: 'ربط',
      unlink: 'إلغاء الربط',
      linked: 'متصل',
      offline: 'غير متصل'
    }
  }[language];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`pt-24 pb-32 px-6 max-w-5xl mx-auto space-y-12 ${isRTL ? 'font-sans' : ''}`}
    >
      {/* Profile Header */}
      <section className="bg-surface-container-low p-8 rounded-3xl relative overflow-hidden">
        {/* Cover Image */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary/20 to-tertiary-container/20 group">
          <img 
            src="https://picsum.photos/seed/uae/1200/400" 
            alt="Cover" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <ImageIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-10 mt-12">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-surface-container-high">
              <img 
                src="https://picsum.photos/seed/hassan/200/200" 
                alt="Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <button className="absolute bottom-1 right-1 p-2 bg-primary text-white rounded-full shadow-lg hover:scale-110 transition-transform">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-grow text-center md:text-left pb-2">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
              <h1 className="text-3xl font-black text-on-surface">Hassan Al Jabri</h1>
              <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-full w-fit mx-auto md:mx-0">{t.proCreator}</span>
            </div>
            <p className="text-on-surface-variant font-medium mb-4 max-w-md">{t.bio}</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold text-outline">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>hassan.aljabri@gallerycms.ae</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{t.joined}</span>
              </div>
            </div>
          </div>

          <button className="flex items-center gap-2 px-6 py-3 bg-white text-on-surface font-black text-xs uppercase tracking-widest rounded-xl shadow-sm hover:bg-surface-container-lowest transition-all border border-surface-container-high">
            <Edit3 className="w-4 h-4" />
            <span>{t.editProfile}</span>
          </button>
        </div>
      </section>

      {/* Account Integration */}
      <section className="bg-surface-container-low p-8 rounded-3xl">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-on-surface mb-1">{t.accountIntegration}</h2>
          <p className="text-sm text-on-surface-variant">{t.integrationDesc}</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { id: 'Facebook', icon: Facebook, color: 'text-blue-600', bg: 'bg-blue-50', linked: false },
            { id: 'Instagram', icon: Instagram, color: 'text-pink-600', bg: 'bg-pink-50', linked: true },
            { id: 'YouTube', icon: Youtube, color: 'text-red-600', bg: 'bg-red-50', linked: false },
            { id: 'TikTok', icon: Music, color: 'text-black', bg: 'bg-gray-100', linked: false },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.id} className={`bg-surface-container-lowest p-5 rounded-2xl flex flex-col gap-4 group transition-all hover:bg-white shadow-sm border-2 ${p.linked ? 'border-primary-container' : 'border-transparent'}`}>
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl ${p.bg} flex items-center justify-center ${p.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${p.linked ? 'bg-primary/10 text-primary' : 'bg-surface-container-high text-outline'}`}>
                    {p.linked ? t.linked : t.offline}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-sm">{p.id}</h3>
                  <button className={`mt-2 text-[11px] font-black uppercase tracking-widest hover:underline ${p.linked ? 'text-error' : 'text-primary'}`}>
                    {p.linked ? t.unlink : t.connect}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Theme & Language Preferences */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface-container-low p-8 rounded-3xl">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-on-surface mb-1">{t.appearance}</h2>
            <p className="text-sm text-on-surface-variant">{t.appearanceDesc}</p>
          </div>
          
          <div className="flex p-2 bg-surface-container-lowest rounded-2xl border border-surface-container-high relative">
            <motion.div 
              className="absolute top-2 bottom-2 left-2 w-[calc(50%-8px)] bg-primary rounded-xl"
              animate={{ x: theme === 'light' ? 0 : (isRTL ? '-100%' : '100%') }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button 
              onClick={() => theme !== 'light' && toggleTheme()}
              className={`flex-1 py-4 flex items-center justify-center gap-3 relative z-10 transition-colors duration-300 ${theme === 'light' ? 'text-white' : 'text-on-surface-variant'}`}
            >
              <Sun className="w-5 h-5" />
              <span className="text-sm font-bold">{t.light}</span>
            </button>
            <button 
              onClick={() => theme !== 'dark' && toggleTheme()}
              className={`flex-1 py-4 flex items-center justify-center gap-3 relative z-10 transition-colors duration-300 ${theme === 'dark' ? 'text-white' : 'text-on-surface-variant'}`}
            >
              <Moon className="w-5 h-5" />
              <span className="text-sm font-bold">{t.dark}</span>
            </button>
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-3xl">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-on-surface mb-1">{t.language}</h2>
            <p className="text-sm text-on-surface-variant">Select your preferred language.</p>
          </div>
          
          <div className="flex p-2 bg-surface-container-lowest rounded-2xl border border-surface-container-high relative">
            <motion.div 
              className="absolute top-2 bottom-2 left-2 w-[calc(50%-8px)] bg-primary rounded-xl"
              animate={{ x: language === 'en' ? 0 : (isRTL ? '-100%' : '100%') }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button 
              onClick={() => setLanguage('en')}
              className={`flex-1 py-4 flex items-center justify-center gap-3 relative z-10 transition-colors duration-300 ${language === 'en' ? 'text-white' : 'text-on-surface-variant'}`}
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm font-bold">English</span>
            </button>
            <button 
              onClick={() => setLanguage('ar')}
              className={`flex-1 py-4 flex items-center justify-center gap-3 relative z-10 transition-colors duration-300 ${language === 'ar' ? 'text-white' : 'text-on-surface-variant'}`}
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm font-bold">العربية</span>
            </button>
          </div>
        </div>
      </section>

      {/* Preferences & Privacy */}
      <section className="bg-surface-container-low p-8 rounded-3xl">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-on-surface mb-1">{t.preferences}</h2>
          <p className="text-sm text-on-surface-variant">{t.prefDesc}</p>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-surface-container-high">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm font-bold">{t.privacy}</span>
            </div>
            <span className="text-xs font-black text-outline uppercase tracking-widest">Public</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-xl border border-surface-container-high">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-primary" />
              <span className="text-sm font-bold">Support</span>
            </div>
            <span className="text-xs font-black text-outline uppercase tracking-widest">Active</span>
          </div>
        </div>
      </section>

      {/* Logout */}
      <div className="pt-4 pb-12 flex justify-center">
        <button className="flex items-center gap-3 px-10 py-4 bg-error/10 text-error font-black text-xs uppercase tracking-[0.2em] rounded-2xl hover:bg-error/20 transition-all active:scale-95">
          <LogOut className="w-5 h-5" />
          <span>{t.logout}</span>
        </button>
      </div>
    </motion.main>
  );
}
