import React, { useState } from 'react';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InteractiveChatProps {
  onPreFillRequest: (type: string, message: string) => void;
}

interface Message {
  id: string;
  sender: 'client' | 'concierge';
  text: string;
  timestamp: string;
}

export default function InteractiveChat({ onPreFillRequest }: InteractiveChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'concierge',
      text: 'Good day. Welcome to Aura Luxe Events. I am your specialized digital valet. How may I assist you in planning your masterpiece today?',
      timestamp: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [choices, setChoices] = useState([
    { label: 'Balloon Color Range', value: 'colors' },
    { label: 'Wedding Service Rates', value: 'weddings' },
    { label: 'Initiate Consultation Checklist', value: 'checklist' },
  ]);

  const handleSendMessage = (text: string, isFromSelector = false) => {
    if (!text.trim()) return;

    // 1. Add client message
    const clientMsg: Message = {
      id: 'client-' + Date.now(),
      sender: 'client',
      text,
      timestamp: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, clientMsg]);
    if (!isFromSelector) {
      setUserInput('');
    }

    // 2. Generate premium concierge reply
    setTimeout(() => {
      let responseText = '';
      if (text.toLowerCase().includes('color') || text === 'colors') {
        responseText = 'We specialize in organic double-stuffed hues. Our signature palettes cover Celestial Gold, Satin Ivory, Muted Sea Glass, Soft Sage, and Ice Platinum. They are 100% premium biodegradable material and bespoke crafted on-site.';
      } else if (text.toLowerCase().includes('wed') || text === 'weddings') {
        responseText = 'Our weddings are managed by elite coordinators. We cover complete vendor coordination, floral arches, custom table setting styling, and day-of timing plans. Click "Inquire Now" on our Weddings menu to load a specialized booking form!';
      } else if (text.toLowerCase().includes('checklist') || text === 'checklist') {
        responseText = 'Of course! I have pre-configured a luxury weddings & balloon custom request layout inside the consultation form below. Please scroll to the "Begin Your Narrative" form to fill in details.';
        onPreFillRequest('wedding', 'Requesting bespoke custom narrative styling for a premium grand wedding.');
      } else {
        responseText = 'Perfect. Aura Events handles every single logistics detail, including setup, staging, custom color-matching, lighting and tear-down. Simply drop us your details in the main narrative worksheet and our chief planner will get in touch.';
      }

      const butlerMsg: Message = {
        id: 'reply-' + Date.now(),
        sender: 'concierge',
        text: responseText,
        timestamp: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, butlerMsg]);
    }, 700);
  };

  return (
    <>
      {/* WhatsApp style floating button trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#0E2F76] text-white hover:bg-[#6FA9FF] active:scale-95 rounded-full flex items-center justify-center shadow-lg hover:shadow-[#0E2F76]/45 transition-all duration-300 group cursor-pointer"
        id="whatsapp-chat-floating-trigger"
        aria-label="Open Aura Concierge Assistant Chat"
      >
        <MessageSquare className="w-6 h-6 transition-transform group-hover:scale-105" />
        
        {/* Hover label */}
        <span className="absolute right-full mr-4 bg-white text-[#0E2F76] font-accent text-[9px] font-bold uppercase tracking-widest py-2 px-3 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-[#0E2F76]/15 hover:border-[#0E2F76]/30 shadow pointer-events-none">
          Message us on WhatsApp
        </span>
      </button>

      {/* Concierge Dialog Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 35 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 35 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className="fixed bottom-26 right-6 md:right-8 z-50 w-full max-w-[360px] bg-[#F4FEFF] border border-[#0E2F76]/10 rounded-xl overflow-hidden shadow-2xl flex flex-col h-[480px]"
          >
            {/* Header part */}
            <div className="bg-[#0E2F76] p-4 text-white flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Sparkles className="w-5 h-5 text-[#6FA9FF]" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-[13px] tracking-wide leading-tight">Aura Luxe Concierge</h4>
                  <span className="text-[10px] text-zinc-300 font-sans tracking-wide">● Active Assistant</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/85 hover:text-white hover:bg-white/15 p-1.5 rounded-full transition-colors cursor-pointer"
                aria-label="Close chat assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conversational timeline body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-sky-200/5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col max-w-[85%] ${
                    m.sender === 'client' ? 'ml-auto items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`p-3 rounded-lg text-xs leading-relaxed ${
                      m.sender === 'client'
                        ? 'bg-[#0E2F76] text-white rounded-br-none'
                        : 'bg-white text-[#4A5568] border border-[#0E2F76]/5 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[8px] text-zinc-400 mt-1 px-1">{m.timestamp}</span>
                </div>
              ))}
            </div>

            {/* Quick choices selector links */}
            <div className="p-3 bg-white/70 border-t border-[#0E2F76]/10 space-y-2">
              <span className="text-[10px] font-accent font-bold tracking-wider text-[#0E2F76] uppercase block px-1">Quick Inquiries:</span>
              <div className="flex flex-wrap gap-1.5">
                {choices.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => handleSendMessage(c.label, true)}
                    className="px-2.5 py-1 text-[10px] font-accent font-medium uppercase tracking-wider text-[#0e2d73] hover:text-white border border-[#0E2F76]/15 hover:bg-[#0E2F76] hover:border-[#0E2F76] rounded transition-all cursor-pointer"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom text Input field bar */}
            <div className="p-3.5 bg-white border-t border-[#00174a]/5 flex gap-2 items-center">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(userInput)}
                placeholder="Compose a query..."
                className="flex-1 bg-[#F4FEFF] border border-[#0E2F76]/10 text-[#4A5568] text-xs px-3 py-2 rounded focus:outline-none focus:border-[#0E2F76]"
              />
              <button
                onClick={() => handleSendMessage(userInput)}
                className="bg-[#0E2F76] hover:bg-[#6FA9FF] text-white p-2.5 rounded transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
