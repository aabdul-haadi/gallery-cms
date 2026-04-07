import { Search, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TopBarProps {
  onBack?: () => void;
  showSearch?: boolean;
}

export default function TopBar({ onBack, showSearch = true }: TopBarProps) {
  const { isRTL } = useLanguage();

  return (
    <header className={`fixed top-0 z-40 bg-surface/80 backdrop-blur-md flex justify-between items-center px-6 py-4 border-b border-surface-container-high/50 transition-all duration-500
      ${isRTL ? 'right-0 md:right-64 left-0' : 'left-0 md:left-64 right-0'}
    `}>
      <div className="flex items-center gap-4">
        {onBack && (
          <button 
            onClick={onBack}
            className="hover:bg-surface-container-low transition-colors p-2 rounded-full active:scale-95 duration-150"
          >
            <ArrowLeft className={`w-5 h-5 text-on-surface ${isRTL ? 'rotate-180' : ''}`} />
          </button>
        )}
        <h1 className="text-xl font-black text-primary font-headline tracking-tight">GalleryCMS</h1>
      </div>
      
      <div className="flex items-center gap-3">
        {showSearch && !onBack && (
          <button className="p-2 rounded-full text-primary hover:bg-surface-container-low transition-colors active:scale-95 duration-150">
            <Search className="w-5 h-5" />
          </button>
        )}
        <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high border-2 border-white shadow-sm">
          <img 
            alt="User Profile Avatar" 
            className="w-full h-full object-cover" 
            src="https://picsum.photos/seed/hassan/200/200" 
          />
        </div>
      </div>
    </header>
  );
}
