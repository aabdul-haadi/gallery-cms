import { Calendar, Users, Bookmark, Share2, MessageSquare, Send, Mail, Link as LinkIcon, MoreVertical } from 'lucide-react';
import { motion } from 'motion/react';
import { ContentItem } from '../types';

interface DetailProps {
  content: ContentItem;
}

export default function Detail({ content }: DetailProps) {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-32 px-4 max-w-xl mx-auto min-h-screen space-y-8"
    >
      {/* Hero Image Section */}
      <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5]">
        <img 
          alt={content.title} 
          className="w-full h-full object-cover" 
          src={content.fullImage || content.thumbnail} 
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        {/* Content Overlay */}
        <div className="absolute bottom-8 start-8 end-8 space-y-4">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full w-fit border border-white/20">
            <Calendar className="w-3.5 h-3.5 text-white" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Oct 24, 2023</span>
          </div>
          <div className="flex justify-between items-end">
            <h2 className="text-2xl font-black text-white leading-tight max-w-[80%]">
              {content.title}
            </h2>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
              <Bookmark className="w-5 h-5 text-white fill-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Caption Section */}
      <div className="space-y-3">
        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-outline">Caption</label>
        <p className="text-on-surface font-medium leading-relaxed">
          {content.caption || "Capturing the timeless elegance of a royal union. Every detail speaks of opulence and love. A night to remember under the Arabian stars. ✨"}
        </p>
      </div>

      {/* Performance Insights Section */}
      <div className="space-y-4">
        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-outline">Performance Insights</label>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Reach', value: '12.4K', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Saves', value: '842', icon: Bookmark, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Shares', value: '315', icon: Share2, color: 'text-blue-600', bg: 'bg-blue-50' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-3xl p-5 border border-surface-container-high shadow-sm flex flex-col items-center gap-3">
              <div className={`p-2 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-center">
                <p className="text-lg font-black text-on-surface">{stat.value}</p>
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Share Section */}
      <div className="bg-surface-container-low rounded-[2.5rem] p-8 space-y-8">
        <h3 className="text-lg font-black text-on-surface">Share with Friends</h3>
        
        <div className="flex justify-between items-center px-2">
          {[
            { label: 'WhatsApp', icon: MessageSquare, color: 'bg-green-500' },
            { label: 'Messenger', icon: Send, color: 'bg-blue-500' },
            { label: 'Direct', icon: MoreVertical, color: 'bg-pink-500' },
            { label: 'Email', icon: Mail, color: 'bg-slate-700' },
          ].map((social, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl ${social.color} flex items-center justify-center text-white shadow-lg shadow-black/5`}>
                <social.icon className="w-6 h-6" />
              </div>
              <span className="text-[9px] font-black uppercase tracking-widest text-outline">{social.label}</span>
            </div>
          ))}
        </div>

        <button className="w-full py-5 bg-primary text-white font-black rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-primary/20 hover:bg-primary-dim transition-all active:scale-[0.98]">
          <LinkIcon className="w-5 h-5" />
          <span className="text-sm uppercase tracking-widest">Copy Original Link</span>
        </button>
      </div>
    </motion.main>
  );
}
