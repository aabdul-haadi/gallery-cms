import { FileEdit, Clock, LineChart } from 'lucide-react';

export default function ContentDock() {
  return (
    <div className="flex justify-center">
      <div className="bg-surface-container-highest/80 backdrop-blur-xl px-6 py-3 rounded-full flex gap-8 shadow-xl border border-white/20">
        <button className="text-primary hover:scale-110 transition-transform">
          <FileEdit className="w-6 h-6" />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <Clock className="w-6 h-6" />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors">
          <LineChart className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
