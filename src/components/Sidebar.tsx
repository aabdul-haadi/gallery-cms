import { Home, PlusCircle, BarChart3, Settings as SettingsIcon, LogOut } from 'lucide-react';
import { View } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  onLogout: () => void;
}

export default function Sidebar({ currentView, onViewChange, onLogout }: SidebarProps) {
  const { language, isRTL } = useLanguage();

  const t = {
    en: {
      home: 'Home',
      create: 'Create',
      insights: 'Insights',
      settings: 'Settings',
      logout: 'Logout'
    },
    ar: {
      home: 'الرئيسية',
      create: 'إنشاء',
      insights: 'إحصائيات',
      settings: 'الإعدادات',
      logout: 'خروج'
    }
  }[language];

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'create', label: t.create, icon: PlusCircle },
    { id: 'insights', label: t.insights, icon: BarChart3 },
    { id: 'settings', label: t.settings, icon: SettingsIcon },
  ];

  return (
    <aside className={`hidden md:flex flex-col w-64 fixed top-0 h-screen bg-surface border-surface-container-high z-50 p-6 transition-all duration-500
      ${isRTL ? 'end-0 border-s' : 'start-0 border-e'}
    `}>
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
          <span className="font-black text-lg">G</span>
        </div>
        <h1 className="text-xl font-black text-primary font-headline tracking-tight">GalleryCMS</h1>
      </div>

      <nav className="flex-grow space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id || (item.id === 'home' && currentView === 'detail');
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-semibold ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-surface-container-high">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-error hover:bg-error/10 transition-all font-semibold"
        >
          <LogOut className="w-5 h-5" />
          <span>{t.logout}</span>
        </button>
      </div>
    </aside>
  );
}
