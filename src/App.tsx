import { useState } from 'react';
import { View, ContentItem } from './types';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import Sidebar from './components/Sidebar';
import SignIn from './screens/SignIn';
import Home from './screens/Home';
import Create from './screens/Create';
import Detail from './screens/Detail';
import Settings from './screens/Settings';
import Insights from './screens/Insights';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('signin');
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const { isRTL } = useLanguage();

  const handleSignIn = () => {
    setCurrentView('home');
  };

  const handleLogout = () => {
    setCurrentView('signin');
    setSelectedContent(null);
  };

  const handleSelectContent = (content: ContentItem) => {
    setSelectedContent(content);
    setCurrentView('detail');
  };

  const handleBack = () => {
    if (currentView === 'detail') {
      setCurrentView('home');
      setSelectedContent(null);
    }
  };

  if (currentView === 'signin') {
    return <SignIn onSignIn={handleSignIn} />;
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row transition-colors duration-500">
      {/* Desktop Sidebar */}
      <Sidebar 
        currentView={currentView} 
        onViewChange={(view) => {
          setCurrentView(view);
          setSelectedContent(null);
        }} 
        onLogout={handleLogout}
      />

      <div className="flex-grow md:ms-64 flex flex-col transition-all duration-500">
        <TopBar 
          onBack={currentView === 'detail' ? handleBack : undefined} 
          showSearch={currentView !== 'create' && currentView !== 'insights'}
        />
        
        <div className="flex-grow">
          {currentView === 'home' && <Home onSelectContent={handleSelectContent} />}
          {currentView === 'create' && <Create />}
          {currentView === 'detail' && selectedContent && <Detail content={selectedContent} />}
          {currentView === 'settings' && <Settings />}
          {currentView === 'insights' && <Insights />}
        </div>

        <BottomNav 
          currentView={currentView} 
          onViewChange={(view) => {
            setCurrentView(view);
            setSelectedContent(null);
          }} 
        />
      </div>
    </div>
  );
}
