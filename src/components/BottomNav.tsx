import { LayoutGrid, PlusSquare, BarChart3, User } from 'lucide-react';
import { View } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function BottomNav({ currentView, onViewChange }: BottomNavProps) {
  const { language, isRTL } = useLanguage();

  const t = {
    en: {
      feed: 'FEED',
      create: 'CREATE',
      insights: 'INSIGHTS',
      profile: 'PROFILE'
    },
    ar: {
      feed: 'الرئيسية',
      create: 'إنشاء',
      insights: 'إحصائيات',
      profile: 'حسابي'
    }
  }[language];

  const navItems = [
    { id: 'home', label: t.feed, icon: LayoutGrid },
    { id: 'create', label: t.create, icon: PlusSquare },
    { id: 'insights', label: t.insights, icon: BarChart3 },
    { id: 'settings', label: t.profile, icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-surface-container-high md:hidden">
      <nav className={`flex items-center justify-around px-2 py-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id || (item.id === 'home' && currentView === 'detail');
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-2xl transition-all ${
                isActive 
                  ? 'bg-primary/15 text-primary' 
                  : 'text-outline-variant hover:text-on-surface'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
              <span className="text-[10px] font-black tracking-wider">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
