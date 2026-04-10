'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, SendHorizontal, MoreVertical } from 'lucide-react';
import Link from 'next/link';

import { aiService } from '@/lib/services/aiService';
import { toast } from 'sonner';

interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  timestamp: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = async () => {
      try {
        // Find existing conversation or create new one
        const data = await aiService.getConversations({ limit: 1 });
        let convo;
        if (data.conversations && data.conversations.length > 0) {
          convo = await aiService.getConversation(data.conversations[0]._id);
        } else {
          convo = await aiService.createConversation('Mental Wellness Support');
        }
        
        setConversationId(convo._id);
        if (convo.messages && convo.messages.length > 0) {
          const formatted: Message[] = convo.messages.map((m: any) => ({
            id: m._id,
            text: m.content,
            sender: m.role === 'USER' ? 'user' : 'ai',
            timestamp: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          }));
          setMessages(formatted);
        } else {
          setMessages([
            {
              id: 'initial',
              text: "Hello! I'm here to listen and support you. What's on your mind today? 🌱",
              sender: 'ai',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }
          ]);
        }
      } catch (error) {
        console.error('Chat init error', error);
        toast.error('Failed to initialize secure chat session.');
      } finally {
        setIsLoading(false);
      }
    };

    initChat();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !conversationId) return;

    const userMessageText = input.trim();
    const newUserMsg: Message = {
      id: Date.now().toString(),
      text: userMessageText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await aiService.sendMessage(conversationId, userMessageText);
      
      const newAiMsg: Message = {
        id: response.messageId,
        text: response.response,
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, newAiMsg]);
      
      if (response.isCrisis) {
        toast.error('Crisis detected. Please see local resources in your dashboard or call emergency services if you are in danger.', {
          duration: 10000,
        });
      }
    } catch (error) {
      toast.error('Failed to receive response. Please check your connection.');
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] md:h-screen w-full bg-[#FAFAFA]">
      {/* Top Bar */}
      <header className="bg-white px-6 py-4 flex items-center justify-between border-b border-primary/20 sticky top-0 z-10 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-2 hover:bg-surface-container rounded-full transition-colors hidden md:block">
            <ArrowLeft className="w-5 h-5 text-on-surface-variant" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4ECDC4] to-primary rounded-full flex items-center justify-center text-white shadow-sm">
                <span className="material-symbols-outlined text-sm">neurology</span>
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h2 className="font-headline font-bold text-lg leading-tight">Palora AI</h2>
              <p className="text-xs text-on-surface-variant">Active now</p>
            </div>
          </div>
        </div>
        <button className="p-2 hover:bg-surface-container rounded-full transition-colors">
          <MoreVertical className="w-5 h-5 text-on-surface-variant" />
        </button>
      </header>

      {/* Chat Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FAFAFA]"
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 text-on-surface-variant">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <p className="font-medium animate-pulse">Securing your sanctuary...</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar (only for AI) */}
                {msg.sender === 'ai' && (
                  <div className="w-8 h-8 bg-[#4ECDC4] rounded-full flex-shrink-0 flex items-center justify-center text-white mt-auto mb-5 shadow-sm">
                    <span className="material-symbols-outlined text-sm">spa</span>
                  </div>
                )}

                {/* Message Bubble */}
                <div className="flex flex-col">
                  <div 
                    className={`p-4 ${
                      msg.sender === 'user' 
                        ? 'bg-primary text-white rounded-2xl rounded-tr-sm tinted-shadow' 
                        : 'bg-[#E8F5E9] text-on-surface rounded-2xl rounded-tl-sm tinted-shadow border border-[#E8F5E9]/50 shadow-sm'
                    }`}
                  >
                    <p className="leading-relaxed font-body text-[15px] whitespace-pre-wrap">{msg.text}</p>
                  </div>
                  <span 
                    className={`text-[11px] text-on-surface-variant mt-1 px-1 ${
                      msg.sender === 'user' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[85%] md:max-w-[70%] flex-row">
              <div className="w-8 h-8 bg-[#4ECDC4] rounded-full flex-shrink-0 flex items-center justify-center text-white mt-auto mb-5 shadow-sm">
                <span className="material-symbols-outlined text-sm">spa</span>
              </div>
              <div className="flex flex-col">
                <div className="p-5 bg-[#E8F5E9] text-on-surface rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5 h-12">
                  <div className="w-2 h-2 bg-[#4ECDC4] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 bg-[#4ECDC4] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 bg-[#4ECDC4] rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-surface-container shrink-0 p-4 md:p-6 pb-28 md:pb-6">
        <form 
          onSubmit={handleSend}
          className="max-w-4xl mx-auto relative flex items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Share what's on your mind..."
            className="w-full bg-surface-container-lowest border border-surface-container focus:outline-none focus:border-[#6EAA78] focus:ring-1 focus:ring-[#6EAA78] shadow-sm rounded-full py-4 pl-6 pr-16 font-body transition-all"
          />
          <button 
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute right-2 bg-primary text-white p-2.5 rounded-full hover:bg-primary-container disabled:opacity-50 disabled:hover:bg-primary transition-transform active:rotate-[-10deg]"
          >
            <SendHorizontal className="w-5 h-5" />
          </button>
        </form>
        <div className="text-center mt-3">
          <p className="text-[11px] text-on-surface-variant/70 font-medium tracking-wide">
            Your conversations are end-to-end encrypted and completely private.
          </p>
        </div>
      </div>
    </div>
  );
}
