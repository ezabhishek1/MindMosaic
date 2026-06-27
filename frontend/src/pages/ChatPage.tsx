// src/pages/ChatPage.tsx
// Conversational AI interface for real-time support

import { useState, useEffect, useRef } from 'react';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { Send, Bot, ShieldAlert } from 'lucide-react';

export default function ChatPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>();
  const [safetyTier, setSafetyTier] = useState<number>(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add initial greeting
    setMessages([{
      role: 'assistant',
      content: `Hi ${user?.name || 'there'}. I'm your AI companion. I'm here to listen, help you navigate stress, or just talk through whatever is on your mind today.`,
      timestamp: new Date().toISOString(),
    }]);
  }, [user]);

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const result = await api.sendChatMessage(text, conversationId);
      
      setConversationId(result.data.conversation_id);
      setSafetyTier(result.data.safety_tier);
      
      const assistantMessage = {
        role: 'assistant',
        content: result.data.reply,
        timestamp: new Date().toISOString(),
        suggestions: result.data.suggestions,
        coping_strategy: result.data.coping_strategy,
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date().toISOString(),
        error: true,
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fade-in" style={{ height: 'calc(100vh - var(--space-xl) * 2)', display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ marginBottom: 'var(--space-md)' }}>
        <h1 className="page-title">
          <Bot size={28} style={{ display: 'inline', marginRight: '0.75rem' }} />
          Companion
        </h1>
        <p className="page-subtitle">A safe, private space to talk through your thoughts.</p>
      </div>

      {safetyTier >= 2 && (
        <div className="safety-banner slide-up" style={{ padding: 'var(--space-sm) var(--space-md)' }}>
          <div className="flex items-center gap-sm">
            <ShieldAlert size={18} color="var(--danger)" />
            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 500, color: 'var(--danger)' }}>
              We've noticed you might be going through a tough time. Check the resources in your journal if you need human support.
            </span>
          </div>
        </div>
      )}

      <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
        {/* Chat Messages */}
        <div className="chat-messages" style={{ padding: 'var(--space-xl)' }}>
          {messages.map((msg, idx) => (
            <div key={idx} className="flex flex-col" style={{ width: '100%', marginBottom: 'var(--space-md)' }}>
              <div className={`chat-bubble ${msg.role === 'user' ? 'user' : 'assistant'}`}>
                {msg.content.split('\n').map((line: string, i: number) => (
                  <p key={i} style={{ minHeight: line ? 'auto' : '1rem' }}>{line}</p>
                ))}
              </div>
              
              {msg.role === 'assistant' && msg.suggestions && msg.suggestions.length > 0 && (
                <div className="suggestions" style={{ alignSelf: 'flex-start', marginLeft: '0.5rem' }}>
                  {msg.suggestions.map((suggestion: string, sIdx: number) => (
                    <button
                      key={sIdx}
                      className="suggestion-chip"
                      onClick={() => handleSend(suggestion)}
                      disabled={loading}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          
          {loading && (
            <div className="chat-bubble assistant">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="chat-input-area" style={{ background: 'var(--bg-secondary)', padding: 'var(--space-md) var(--space-xl)' }}>
          <textarea
            className="input w-full"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            style={{ minHeight: '60px', maxHeight: '150px', resize: 'none' }}
            disabled={loading}
          />
          <button
            className="btn btn-primary btn-icon"
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            style={{ alignSelf: 'flex-end', width: '48px', height: '48px', borderRadius: '50%' }}
            aria-label="Send message"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
