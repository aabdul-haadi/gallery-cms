import { useState, useMemo } from 'react';
import { CloudOff, Video, Image as ImageIcon, Repeat, Search, Facebook, Instagram, Youtube, Music, LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_CONTENT, ContentItem } from '../types';

interface HomeProps {
  onSelectContent: (content: ContentItem) => void;
}

export default function Home({ onSelectContent }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const platforms = [
    { id: 'All', icon: LayoutGrid, color: 'text-primary', bg: 'bg-primary/10' },
    { id: 'Facebook', icon: Facebook, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'Instagram', icon: Instagram, color: 'text-pink-600', bg: 'bg-pink-50' },
    { id: 'YouTube', icon: Youtube, color: 'text-red-600', bg: 'bg-red-50' },
    { id: 'TikTok', icon: Music, color: 'text-black', bg: 'bg-gray-100' },
  ];

  const filteredContent = useMemo(() => {
    return MOCK_CONTENT.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === 'All' || item.platform === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [searchQuery, activeTab]);

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto pt-20 pb-24 px-6"
    >
      {/* Offline Notification */}
      <div className="py-3">
        <div className="bg-surface-container-high rounded-xl px-4 py-2 flex items-center gap-3 w-fit">
          <CloudOff className="w-4 h-4 text-outline" />
          <p className="text-xs font-medium text-on-surface-variant">You are viewing cached content</p>
        </div>
      </div>

      {/* Search & Filter Section */}
      <section className="pt-4 space-y-6">
        <div className="relative">
          <Search className="absolute start-4 top-1/2 -translate-y-1/2 text-outline-variant w-5 h-5" />
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full ps-12 pe-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 text-base placeholder:text-outline-variant outline-none transition-all shadow-sm" 
            placeholder="Search archive..." 
            type="text"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {platforms.map((p) => {
            const Icon = p.icon;
            const isActive = activeTab === p.id;
            return (
              <button 
                key={p.id}
                onClick={() => setActiveTab(p.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all active:scale-95 border-2 ${
                  isActive 
                    ? 'bg-white border-primary text-primary shadow-md' 
                    : 'bg-surface-container-lowest border-transparent text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? p.color : ''}`} />
                <span>{p.id}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="mt-8 space-y-8">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold font-headline tracking-tight text-on-surface">Recent Activity</h2>
          <span className="text-xs font-label uppercase tracking-widest text-outline">Dec 2023</span>
        </div>

        {/* Grid Layout for Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredContent.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectContent(item)}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden group cursor-pointer shadow-sm border border-surface-container-high/50 hover:shadow-xl transition-all"
            >
              <div className="relative h-48">
                <img 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  src={item.thumbnail} 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 end-3 bg-black/20 backdrop-blur-md p-2 rounded-lg">
                  {item.type === 'video' ? <Video className="w-4 h-4 text-white" /> : <ImageIcon className="w-4 h-4 text-white" />}
                </div>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2">
                  <Repeat className="w-3 h-3 text-primary" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-outline-variant">{item.platform}</span>
                </div>
                <p className="text-sm font-medium line-clamp-2 leading-relaxed h-10">{item.title}</p>
                <p className="text-[11px] text-outline pt-1">{item.date} • {item.stats}</p>
              </div>
            </motion.div>
          ))}
          {filteredContent.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <p className="text-on-surface-variant font-medium">No content found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </motion.main>
  );
}
