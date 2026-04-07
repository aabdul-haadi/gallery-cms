import { GalleryThumbnails, Facebook, Building2, Globe, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface SignInProps {
  onSignIn: () => void;
}

export default function SignIn({ onSignIn }: SignInProps) {
  const { language, setLanguage, isRTL } = useLanguage();

  const t = {
    en: {
      welcome: 'Welcome Back',
      access: 'Access your workspace',
      google: 'Google',
      meta: 'Meta',
      orgLogin: 'Organization Login',
      workspaceId: 'Workspace ID',
      placeholder: 'your-org-handle',
      continue: 'Continue',
      newTo: 'New to GalleryCMS?',
      getStarted: 'Get started',
      support: 'Support'
    },
    ar: {
      welcome: 'مرحباً بعودتك',
      access: 'الدخول إلى مساحة العمل',
      google: 'جوجل',
      meta: 'ميتا',
      orgLogin: 'تسجيل دخول المؤسسة',
      workspaceId: 'معرف مساحة العمل',
      placeholder: 'معرف-مؤسستك',
      continue: 'متابعة',
      newTo: 'جديد في GalleryCMS؟',
      getStarted: 'ابدأ الآن',
      support: 'الدعم'
    }
  }[language];

  return (
    <div className={`bg-surface text-on-surface min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden ${isRTL ? 'font-sans' : ''}`}>
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(64,95,145,0.05),transparent_70%)]"></div>
      
      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[440px] flex flex-col items-center space-y-10"
      >
        {/* Logo & Title */}
        <header className="flex flex-col items-center space-y-6">
          <div className="flex items-center justify-center w-20 h-20 rounded-[2rem] bg-primary/10 text-primary shadow-sm border border-primary/20">
            <GalleryThumbnails className="w-10 h-10" />
          </div>
          <div className="text-center space-y-1">
            <h1 className="text-4xl font-black tracking-tight text-primary font-headline">GalleryCMS</h1>
          </div>
        </header>

        {/* Welcome Text */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-on-surface">{t.welcome}</h2>
          <p className="text-on-surface-variant font-medium">{t.access}</p>
        </div>

        {/* Social Login Buttons */}
        <div className="w-full grid grid-cols-2 gap-4">
          <button 
            onClick={onSignIn}
            className="flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-white border border-surface-container-high text-on-surface font-bold hover:bg-surface-container-low transition-all shadow-sm active:scale-[0.98]"
          >
            <img 
              alt="Google" 
              className="w-5 h-5" 
              src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" 
            />
            <span className="text-sm">{t.google}</span>
          </button>
          <button 
            onClick={onSignIn}
            className="flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-white border border-surface-container-high text-on-surface font-bold hover:bg-surface-container-low transition-all shadow-sm active:scale-[0.98]"
          >
            <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
              <Facebook className="w-3 h-3 text-white fill-current" />
            </div>
            <span className="text-sm">{t.meta}</span>
          </button>
        </div>

        {/* Divider */}
        <div className="w-full flex items-center gap-4">
          <div className="flex-grow h-px bg-surface-container-high"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-outline">{t.orgLogin}</span>
          <div className="flex-grow h-px bg-surface-container-high"></div>
        </div>

        {/* Workspace ID Input */}
        <div className="w-full space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant ms-1">{t.workspaceId}</label>
            <div className="relative group">
              <input 
                className="w-full bg-surface-container-low border border-surface-container-high focus:border-primary focus:bg-white transition-all p-4 rounded-2xl outline-none text-on-surface placeholder:text-outline-variant font-medium pe-12" 
                placeholder={t.placeholder}
                type="text"
              />
              <Building2 className="absolute end-4 top-1/2 -translate-y-1/2 w-5 h-5 text-outline-variant group-focus-within:text-primary transition-colors" />
            </div>
          </div>
          
          <button 
            onClick={onSignIn}
            className="w-full py-5 rounded-2xl bg-primary text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:bg-primary-dim transition-all active:scale-[0.98]"
          >
            {t.continue}
          </button>
        </div>

        {/* Footer Links */}
        <div className="text-center">
          <p className="text-sm font-bold text-on-surface-variant">
            {t.newTo} <button className="text-primary hover:underline">{t.getStarted}</button>
          </p>
        </div>

        {/* Bottom Navigation */}
        <div className="pt-10">
          <div className="bg-white/50 backdrop-blur-md border border-surface-container-high px-6 py-3 rounded-full flex items-center gap-6 shadow-sm">
            <button 
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
            <div className="w-px h-4 bg-surface-container-high"></div>
            <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.support}</span>
            </button>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
