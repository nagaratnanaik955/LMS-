'use client';

import React, { useState, useRef, useEffect } from 'react';

type Message = {
  id: string;
  role: 'user' | 'bot';
  text: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'bot', text: 'Hi there! I am the KodNest AI Assistant. How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        text: "I am an AI assistant in demo mode! Let me know if you need help enrolling in our Python or Java Masterclasses.",
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-10 right-10 w-16 h-16 bg-[#5143ff] hover:bg-[#4034db] rounded-full flex items-center justify-center text-white shadow-[0_8px_30px_rgb(81,67,255,0.4)] transition-all hover:scale-105 active:scale-95 z-50 focus:outline-none"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-[28px] w-[28px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-10 right-10 w-[90vw] sm:w-[360px] h-[550px] max-h-[85vh] bg-white/70 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_10px_40px_rgb(0,0,0,0.15)] flex flex-col z-50 overflow-hidden transform transition-all duration-300">
          {/* Header */}
          <div className="h-[72px] bg-gradient-to-r from-[#5143ff] to-[#7f37f3] flex items-center justify-between px-5 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
                <span className="text-white font-extrabold text-[15px] tracking-wider">AI</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white text-[16px] leading-tight">AI Assistant</span>
                <span className="text-white/80 text-[12px] font-medium leading-tight">Online</span>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-transparent custom-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'bot' && (
                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#5143ff] to-[#7f37f3] flex items-center justify-center mr-2 shrink-0 self-end mb-1">
                     <span className="text-white font-bold text-[10px]">AI</span>
                   </div>
                )}
                <div
                  className={`max-w-[75%] px-4 py-3 text-[15px] leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-[#5143ff] text-white rounded-[20px] rounded-br-[4px]'
                      : 'bg-white/90 backdrop-blur-md border border-white/50 text-[#1e293b] rounded-[20px] rounded-bl-[4px]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start items-end">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#5143ff] to-[#7f37f3] flex items-center justify-center mr-2 shrink-0 mb-1">
                  <span className="text-white font-bold text-[10px]">AI</span>
                </div>
                <div className="bg-white/90 backdrop-blur-md border border-white/50 text-slate-400 rounded-[20px] rounded-bl-[4px] px-5 py-4 shadow-sm flex items-center gap-1.5 h-[46px]">
                  <span className="animate-bounce inline-block w-1.5 h-1.5 bg-[#5143ff] rounded-full" style={{ animationDelay: '0ms' }} />
                  <span className="animate-bounce inline-block w-1.5 h-1.5 bg-[#5143ff] rounded-full" style={{ animationDelay: '150ms' }} />
                  <span className="animate-bounce inline-block w-1.5 h-1.5 bg-[#5143ff] rounded-full" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="h-20 bg-white/60 backdrop-blur-xl border-t border-white/50 flex items-center px-4 shrink-0 pb-1">
            <div className="flex-1 bg-white/80 border border-slate-200 rounded-full flex items-center px-4 h-12 shadow-sm focus-within:border-[#5143ff] focus-within:ring-2 focus-within:ring-[#5143ff]/20 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 outline-none text-[15px] text-[#1e293b] placeholder-slate-400 bg-transparent"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="ml-2 w-8 h-8 rounded-full bg-[#5143ff] flex items-center justify-center text-white disabled:opacity-50 transition-transform active:scale-95"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 relative left-[1px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
