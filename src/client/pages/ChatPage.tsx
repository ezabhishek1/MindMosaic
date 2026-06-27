import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedResources?: Array<{ title: string; type: string }>;
}

export default function ChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    // Initial welcome message
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: `Hi ${user?.name || 'there'}. I'm here to listen and support you. How are you feeling right now?`,
        timestamp: new Date().toISOString()
      }
    ]);
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ message: userMessage.content, history: messages.slice(-5) })
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.data.reply,
        timestamp: new Date().toISOString(),
        suggestedResources: data.data.suggestedResources
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      // Fallback message
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please take a deep breath, and we can try again in a moment.",
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col"
    >
      <div className="mb-6 flex-shrink-0">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">AI Companion</h1>
        <p className="text-gray-400 font-body">A safe, private space to talk through your stress.</p>
      </div>

      <div className="flex-1 liquid-glass rounded-[40px] flex flex-col overflow-hidden relative border-t-white/20 border-l-white/20 shadow-2xl">
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          <div className="text-center text-xs text-gray-500 mb-8 font-medium">
            This is a safe space. All messages are encrypted and private.
          </div>
          
          {messages.map((msg, i) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div 
                className={`max-w-[85%] md:max-w-[75%] p-4 rounded-3xl text-sm md:text-base font-body leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-purple/20 text-purple-100 rounded-tr-sm self-end' 
                    : 'liquid-glass text-gray-200 rounded-tl-sm self-start'
                }`}
              >
                {msg.content}
              </div>
              <span className="text-[10px] text-gray-500 mt-2 px-2">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>

              {msg.suggestedResources && msg.suggestedResources.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3 pl-2">
                  {msg.suggestedResources.map((res, idx) => (
                    <span key={idx} className="text-xs px-3 py-1.5 rounded-full liquid-glass border border-accent/30 text-accent cursor-pointer hover:bg-white/10 transition-colors">
                      {res.title}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
          
          {isLoading && (
            <div className="self-start liquid-glass p-4 rounded-full flex gap-1 items-center max-w-[80px]">
              <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full"></div>
              <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full"></div>
              <div className="typing-dot w-2 h-2 bg-gray-400 rounded-full"></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-bg/50 backdrop-blur-md border-t border-white/5">
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="w-full bg-white/5 border border-white/10 rounded-full pl-6 pr-24 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple focus:ring-1 focus:ring-purple transition-all font-body"
            />
            <div className="absolute right-2 flex items-center gap-2">
              <button type="button" className="p-2 text-gray-400 hover:text-white transition-colors">
                <Mic size={20} />
              </button>
              <button 
                type="submit" 
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 rounded-full liquid-glass-strong hover:bg-white/10 flex items-center justify-center text-white transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
              >
                <Send size={18} className="ml-1" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
