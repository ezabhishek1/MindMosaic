import React from 'react';
import { motion } from 'framer-motion';

export default function InsightsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">AI Insights</h1>
        <p className="text-gray-400 font-body">Your emotional data visualized to help you understand trends and prevent burnout.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2 liquid-glass rounded-[32px] p-8 min-h-[400px] flex flex-col"
          >
              <div className="flex justify-between items-center mb-8">
                  <h3 className="text-lg font-medium text-white">Stress Trend</h3>
                  <span className="text-xs text-accent liquid-glass px-3 py-1 rounded-full">Last 7 Days</span>
              </div>
              
              <div className="flex-grow relative w-full flex items-end justify-between px-2 pb-4 pt-12 border-b border-white/10">
                  {[30, 45, 20, 60, 80, 50, 25].map((h, i) => (
                      <div key={i} className="flex flex-col items-center gap-3 relative group">
                          <motion.div 
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                              className="w-8 md:w-12 rounded-t-lg bg-gradient-to-t from-white/5 to-purple/40 relative overflow-hidden"
                          >
                              <div className="absolute top-0 w-full h-1 bg-purple"></div>
                          </motion.div>
                          <span className="text-xs text-gray-500">Day {i+1}</span>
                      </div>
                  ))}
                  
                  <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <motion.path 
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: 1, opacity: 1 }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          d="M 5,70 Q 20,55 35,80 T 65,40 T 95,75" 
                          fill="none" 
                          stroke="#A78BFA" 
                          strokeWidth="2"
                          strokeLinecap="round"
                      />
                  </svg>
              </div>
          </motion.div>

          <div className="flex flex-col gap-6">
              <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="liquid-glass rounded-[32px] p-8 flex-grow"
              >
                  <h3 className="text-lg font-medium text-white mb-6">Sleep Quality</h3>
                  <div className="flex items-center gap-4 mb-4">
                      <div className="text-4xl font-heading text-blue">6.5<span className="text-lg text-gray-400">h</span></div>
                      <div className="text-xs text-red-400 bg-red-400/10 px-2 py-1 rounded-full">-1.2h vs last week</div>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "65%" }}
                          transition={{ duration: 1 }}
                          className="h-full bg-blue rounded-full"
                      ></motion.div>
                  </div>
              </motion.div>

              <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="liquid-glass rounded-[32px] p-8 flex-grow"
              >
                  <h3 className="text-lg font-medium text-white mb-6">Journal Themes</h3>
                  <div className="flex flex-wrap gap-2">
                      {['Comparison', 'Parents', 'Mock Tests', 'Sleep', 'Confidence'].map((theme, i) => (
                          <span key={i} className="text-sm px-4 py-2 rounded-full liquid-glass-strong text-gray-200">
                              {theme}
                          </span>
                      ))}
                  </div>
              </motion.div>
          </div>
      </div>

      <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 liquid-glass-strong rounded-[32px] p-8 md:p-10 border-l-4 border-l-accent"
      >
          <div className="flex items-center gap-3 mb-4">
              <span className="material-icons-outlined text-accent">auto_awesome</span>
              <h3 className="text-accent font-medium tracking-wide text-sm uppercase">Weekly Reflection</h3>
          </div>
          <p className="text-xl md:text-2xl text-gray-200 leading-relaxed font-body">
              I noticed your stress increases after comparing mock test scores with friends. Your confidence improves on days when you sleep more than seven hours. <br/><br/>
              <span className="text-white font-medium">Would you like to explore these patterns?</span>
          </p>
      </motion.div>
    </motion.div>
  );
}
