import React from 'react';
import { useAuth } from '../context/AuthContext';
import { PenTool, MessageSquare, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">Welcome back, {user?.name || 'Friend'}</h1>
          <p className="text-gray-400 font-body">Here's a snapshot of your mental wellness journey.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div onClick={() => navigate('/journal')} className="liquid-glass rounded-[24px] p-6 hover:bg-white/10 hover:-translate-y-1 transition-all cursor-pointer group">
          <div className="w-12 h-12 liquid-glass-strong rounded-xl flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform">
            <PenTool size={24} />
          </div>
          <h2 className="text-xl font-medium text-white mb-2 font-body">New Journal Entry</h2>
          <p className="text-sm text-gray-400 font-body">Reflect on your day and track your emotional state.</p>
        </div>

        <div onClick={() => navigate('/chat')} className="liquid-glass rounded-[24px] p-6 hover:bg-white/10 hover:-translate-y-1 transition-all cursor-pointer group">
          <div className="w-12 h-12 liquid-glass-strong rounded-xl flex items-center justify-center text-purple mb-4 group-hover:scale-110 transition-transform">
            <MessageSquare size={24} />
          </div>
          <h2 className="text-xl font-medium text-white mb-2 font-body">Talk to AI Companion</h2>
          <p className="text-sm text-gray-400 font-body">Get immediate, empathetic support whenever you need it.</p>
        </div>

        <div onClick={() => navigate('/insights')} className="liquid-glass rounded-[24px] p-6 hover:bg-white/10 hover:-translate-y-1 transition-all cursor-pointer group">
          <div className="w-12 h-12 liquid-glass-strong rounded-xl flex items-center justify-center text-blue mb-4 group-hover:scale-110 transition-transform">
            <TrendingUp size={24} />
          </div>
          <h2 className="text-xl font-medium text-white mb-2 font-body">View Insights</h2>
          <p className="text-sm text-gray-400 font-body">Analyze patterns and understand your emotional trends.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="liquid-glass rounded-[32px] p-8">
          <h2 className="text-2xl font-heading font-medium text-white mb-6">Recent Activity</h2>
          <div className="space-y-4">
             <div className="flex items-center gap-4 p-4 liquid-glass-subtle rounded-2xl">
               <div className="w-2 h-2 rounded-full bg-accent"></div>
               <div>
                 <p className="text-white text-sm font-medium">Completed a Journal Entry</p>
                 <p className="text-xs text-gray-500">2 hours ago</p>
               </div>
             </div>
             <div className="flex items-center gap-4 p-4 liquid-glass-subtle rounded-2xl">
               <div className="w-2 h-2 rounded-full bg-purple"></div>
               <div>
                 <p className="text-white text-sm font-medium">Chatted with AI Companion</p>
                 <p className="text-xs text-gray-500">Yesterday</p>
               </div>
             </div>
          </div>
        </div>

        <div className="liquid-glass-strong rounded-[32px] p-8 border-l-4 border-l-accent flex flex-col justify-center">
          <h2 className="text-xl font-medium text-accent uppercase tracking-wider text-sm mb-4 flex items-center gap-2">
            <span className="material-icons-outlined">auto_awesome</span> Daily Tip
          </h2>
          <p className="text-xl text-gray-200 leading-relaxed font-body">
            "Remember to take short breaks during your study sessions. A 5-minute walk can significantly improve your focus and reduce anxiety."
          </p>
        </div>
      </div>
    </motion.div>
  );
}
