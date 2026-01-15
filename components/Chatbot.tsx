import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { generateResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const SUGGESTIONS = [
  "What are Luka's main skills?",
  "Tell me about  3D Website Showcase",
  "Is Luka available for hire?"
];

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Greetings. I am Nugzari, Luka's AI assistant. I am here to provide information about his development work and projects.",
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [typingMessageId, setTypingMessageId] = useState<string | null>(null);
  const [typingText, setTypingText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, typingText]);

  const startTyping = useCallback((fullText: string, messageId: string) => {
    setTypingMessageId(messageId);
    setTypingText('');
    let index = 0;
    const typeNext = () => {
      if (index < fullText.length) {
        const nextText = fullText.slice(0, index + 1);
        setTypingText(nextText);
        setMessages(prev => prev.map(msg => 
          msg.id === messageId ? { ...msg, text: nextText } : msg
        ));
        index += 1;
        setTimeout(typeNext, 30);
      } else {
        setTypingMessageId(null);
        setTypingText('');
      }
    };
    typeNext();
  }, []);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await generateResponse(userMsg.text);

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: '', // start empty for typing effect
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMsg]);
      setIsLoading(false);
      startTyping(responseText, botMsg.id);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-[350px] sm:w-[400px] bg-black/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-zinc-900 to-black border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-white border border-white/10">
                    <Sparkles size={14} className="text-primary" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-black rounded-full" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm tracking-wide">Nugzari</h3>
                  <p className="text-[10px] text-zinc-400">Luka's Assistant</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-full"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-white text-black rounded-br-sm'
                        : 'bg-zinc-900 text-zinc-100 rounded-bl-sm border border-white/10'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">
                      {msg.text}
                      {typingMessageId === msg.id && (
                        <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse" />
                      )}
                    </p>
                  </div>
                </div>
              ))}
              
              {/* Suggestion Chips (Only show if few messages or last was from model) */}
              {!isLoading && messages.length < 4 && messages[messages.length - 1].role === 'model' && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {SUGGESTIONS.map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => handleSendMessage(suggestion)}
                      className="text-xs bg-zinc-800 hover:bg-zinc-700 border border-white/5 text-zinc-300 py-2 px-3 rounded-full transition-colors text-left"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-900 rounded-2xl rounded-bl-none px-4 py-3 border border-white/5 flex items-center gap-3">
                    <Loader2 className="animate-spin text-primary" size={16} />
                    <span className="text-xs text-zinc-400 font-medium tracking-wide">
                      Thinking...
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-white/10 bg-zinc-900/50">
              <form onSubmit={handleSubmit} className="flex gap-2 relative items-end">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Nugzari..."
                  className="flex-1 bg-black/50 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors placeholder:text-zinc-600 h-[46px]"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="p-3 bg-white text-black rounded-xl hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} fill="currentColor" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="group relative w-16 h-16 bg-white rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center text-black z-50 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>
    </div>
  );
};

export default Chatbot;