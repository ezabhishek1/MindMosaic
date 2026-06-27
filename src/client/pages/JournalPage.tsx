import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

interface Entry {
  id: string;
  content: string;
  createdAt: string;
  analysis?: {
    sentimentScore: number;
    primaryEmotion: string;
    riskTier: number;
    themes: string[];
    reflectionPrompt: string;
  };
}

export default function JournalPage() {
  const { user } = useAuth();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchEntries = async () => {
    try {
      const response = await fetch('/api/journal', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      if (response.ok) {
        const data = await response.json();
        setEntries(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch entries', err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/journal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ content })
      });

      if (!response.ok) throw new Error('Failed to save entry');
      
      setContent('');
      await fetchEntries();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">My Journal</h1>
        <p className="text-gray-400 font-body">A safe space for your thoughts. AI will analyze your entries to help you understand your patterns.</p>
      </div>

      <div className="liquid-glass rounded-[32px] p-8 mb-8">
        {error && <div className="mb-4 text-red-400 text-sm bg-red-400/10 p-3 rounded-xl">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="How are you feeling today?"
            className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 text-white placeholder-gray-500 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all min-h-[160px] resize-y mb-4"
            required
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="liquid-glass-strong hover:bg-white/10 px-8 py-3 rounded-full text-white font-medium transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isSubmitting ? 'Saving...' : 'Save Entry'} <span className="material-icons-outlined text-sm">edit_note</span>
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-heading font-medium text-white mb-4">Past Entries</h2>
        
        {entries.length === 0 ? (
          <div className="text-center p-8 liquid-glass rounded-[24px]">
            <p className="text-gray-400">No journal entries yet. Start writing above!</p>
          </div>
        ) : (
          entries.map((entry, i) => (
            <motion.div 
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="liquid-glass rounded-[24px] p-6 hover:bg-white/10 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-sm text-gray-500 font-medium">
                  {new Date(entry.createdAt).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
                
                {entry.analysis && (
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    entry.analysis.sentimentScore > 0 ? 'bg-success/20 text-success' :
                    entry.analysis.sentimentScore < 0 ? 'bg-red-400/20 text-red-400' :
                    'bg-blue/20 text-blue'
                  }`}>
                    {entry.analysis.primaryEmotion}
                  </span>
                )}
              </div>
              
              <p className="text-gray-200 whitespace-pre-wrap leading-relaxed font-body text-lg mb-6">{entry.content}</p>
              
              {entry.analysis && entry.analysis.themes.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {entry.analysis.themes.map((theme, idx) => (
                    <span key={idx} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                      {theme}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
