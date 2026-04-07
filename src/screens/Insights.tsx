import { TrendingUp, Users, Eye, Share2, ArrowUpRight, ArrowDownRight, Facebook, Instagram, Youtube, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const DATA = [
  { name: 'Mon', views: 4000, engagement: 2400 },
  { name: 'Tue', views: 3000, engagement: 1398 },
  { name: 'Wed', views: 2000, engagement: 9800 },
  { name: 'Thu', views: 2780, engagement: 3908 },
  { name: 'Fri', views: 1890, engagement: 4800 },
  { name: 'Sat', views: 2390, engagement: 3800 },
  { name: 'Sun', views: 3490, engagement: 4300 },
];

const PLATFORM_DATA = [
  { name: 'Instagram', value: 40, color: '#E1306C', icon: Instagram },
  { name: 'TikTok', value: 30, color: '#000000', icon: Music },
  { name: 'Facebook', value: 20, color: '#1877F2', icon: Facebook },
  { name: 'YouTube', value: 10, color: '#FF0000', icon: Youtube },
];

export default function Insights() {
  const { language, isRTL } = useLanguage();

  const t = {
    en: {
      title: 'Insights.',
      desc: 'Real-time performance metrics for your digital gallery.',
      totalViews: 'Total Views',
      engagement: 'Engagement',
      newFollowers: 'New Followers',
      totalShares: 'Total Shares',
      performance: 'Performance Overview',
      distribution: 'Platform Distribution'
    },
    ar: {
      title: 'الإحصائيات.',
      desc: 'مقاييس الأداء في الوقت الفعلي لمعرضك الرقمي.',
      totalViews: 'إجمالي المشاهدات',
      engagement: 'التفاعل',
      newFollowers: 'متابعون جدد',
      totalShares: 'إجمالي المشاركات',
      performance: 'نظرة عامة على الأداء',
      distribution: 'توزيع المنصات'
    }
  }[language];

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-32 px-6 max-w-7xl mx-auto"
    >
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">{t.title}</h1>
        <p className="text-on-surface-variant font-medium">{t.desc}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: t.totalViews, value: '124.5k', trend: '+12%', up: true, icon: Eye, color: 'text-primary' },
          { label: t.engagement, value: '8.2%', trend: '+0.5%', up: true, icon: TrendingUp, color: 'text-tertiary' },
          { label: t.newFollowers, value: '1,240', trend: '-2%', up: false, icon: Users, color: 'text-on-surface' },
          { label: t.totalShares, value: '452', trend: '+18%', up: true, icon: Share2, color: 'text-primary' },
        ].map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container-high/50">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg bg-surface-container-low ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.up ? 'text-green-600' : 'text-red-600'}`}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-sm font-medium text-on-surface-variant mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-on-surface">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-container-high/50">
          <h3 className="text-lg font-bold mb-6">{t.performance}</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#405f91" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#405f91" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e1e9ee" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#717c82' }} 
                  reversed={isRTL}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#717c82' }} 
                  orientation={isRTL ? 'right' : 'left'}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                  itemStyle={{ textAlign: isRTL ? 'right' : 'left' }}
                />
                <Area type="monotone" dataKey="views" stroke="#405f91" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Distribution */}
        <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-surface-container-high/50">
          <h3 className="text-lg font-bold mb-6">{t.distribution}</h3>
          <div className="space-y-6">
            {PLATFORM_DATA.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg bg-surface-container-low ${p.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-bold text-on-surface">{p.name}</span>
                    </div>
                    <span className="text-sm font-black text-primary">{p.value}%</span>
                  </div>
                  <div className="h-3 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${p.value}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.main>
  );
}
