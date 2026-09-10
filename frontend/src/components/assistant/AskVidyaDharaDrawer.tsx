'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, BookOpen, Bot, User, CornerDownLeft, Sparkles, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export interface AskVidyaDharaDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

// Alias for backwards compatibility
export type AskStatSaarthiDrawerProps = AskVidyaDharaDrawerProps;

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  citation?: string;
  formula?: string;
  code?: string;
}

export default function AskVidyaDharaDrawer({
  isOpen,
  onClose,
  initialQuery,
}: AskVidyaDharaDrawerProps) {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: 'Namaste. I am VidyaDhara, your statistical assistant. Ask questions on MoSPI manuals, sampling formulas, survey methods, or Python data validation.',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    'How is the multiplier derived in multi-stage NSS designs?',
    'Explain the difference between CPI Rural, Urban, and Combined.',
    'What is UN-NQAF Principle 4 on statistical confidentiality?',
    'Python script to parse fixed-width NSS microdata with layout file',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const q = textToSend || input;
    if (!q.trim()) return;

    // Add user message
    const userMsg: Message = { sender: 'user', text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let aiResponse: Message;

      const lower = q.toLowerCase();
      if (lower.includes('multiplier') || lower.includes('nss')) {
        aiResponse = {
          sender: 'assistant',
          text: 'In National Sample Survey (NSS) multi-stage stratified designs, the multiplier represents the reciprocal of the probability of inclusion of the ultimate sampling unit (USU) in the sample.',
          formula: 'W_{ij} = \\frac{1}{P_{i} \\times P_{j|i}} = \\frac{Z}{n \\times Z_i} \\times \\frac{H_i}{h_i}',
          citation: 'MoSPI NSSO (FOD) Field Instructions Handbook — Estimation Procedure for Household Surveys (Section 6.2)',
        };
      } else if (lower.includes('cpi') || lower.includes('inflation')) {
        aiResponse = {
          sender: 'assistant',
          text: 'The Consumer Price Index (CPI Base 2012=100) measures changes over time in the general level of prices of goods and services consumed by target populations. MoSPI publishes three variants: CPI (Rural), CPI (Urban), and CPI (Combined).',
          formula: 'I_{combined} = \\frac{W_R \\times I_R + W_U \\times I_U}{W_R + W_U}',
          citation: 'MoSPI Central Statistics Office (CSO) — Consumer Price Index Manual (Base 2012=100)',
        };
      } else if (lower.includes('un-nqaf') || lower.includes('confidentiality') || lower.includes('quality')) {
        aiResponse = {
          sender: 'assistant',
          text: 'UN-NQAF Principle 4 guarantees Statistical Confidentiality: Individual records collected by statistical agencies must remain strictly confidential and be used exclusively for statistical purposes. When releasing district-level tabulations, cells with sample counts n < 3 must be suppressed, along with complementary secondary suppression.',
          citation: 'United Nations National Quality Assurance Framework (UN-NQAF) & MoSPI Data Dissemination Policy 2024',
        };
      } else if (lower.includes('python') || lower.includes('microdata')) {
        aiResponse = {
          sender: 'assistant',
          text: 'Here is an optimized Python routine using Pandas and Polars to parse NSS 68th / 79th Round fixed-width raw files without memory exhaustion:',
          code: `import pandas as pd\n\n# NSS Microdata Layout Definition\ncol_specs = [(0, 3), (3, 5), (5, 8), (8, 16)]\ncol_names = ['ROUND', 'STATE_UT', 'DISTRICT', 'WEIGHT_MULTIPLIER']\n\n# Parse raw text file with vectorized parser\ndf = pd.read_fwf(\n    'NSS79_Schedule10.txt',\n    colspecs=col_specs,\n    names=col_names,\n    dtype={'ROUND': str, 'STATE_UT': str}\n)\n\n# Normalizing sub-sample multiplier (divide by 100)\ndf['ADJ_WEIGHT'] = df['WEIGHT_MULTIPLIER'].astype(float) / 100.0\nprint(f"Loaded {len(df):,} survey records.")`,
          citation: 'MoSPI Computer Centre Technical Bulletin: Automated Microdata Processing Workflows',
        };
      } else {
        aiResponse = {
          sender: 'assistant',
          text: `Based on MoSPI guidelines, "${q}" is covered in official statistical training manuals. Review relevant NSSO field manuals and iGOT courses for detailed procedures.`,
          citation: 'MoSPI National Statistical Commission Advisory Bulletin',
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 600);
  };

  useEffect(() => {
    if (isOpen && initialQuery) {
      handleSend(initialQuery);
    }
  }, [isOpen, initialQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-end sm:justify-end p-0 sm:p-6 pointer-events-none">
      {/* Soft Dimming Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/25 backdrop-blur-xs transition-opacity duration-500 pointer-events-auto animate-in fade-in"
      />

      {/* Smooth Rounded Popup Window gliding in slowly from the edge */}
      <div 
        className="pointer-events-auto relative w-full sm:max-w-[440px] md:max-w-[460px] h-[85vh] sm:h-[600px] max-h-[680px] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#E6DFD3] flex flex-col justify-between overflow-hidden z-10 transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1) animate-in slide-in-from-bottom-8 sm:slide-in-from-right-8 fade-in"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E6DFD3] flex items-center justify-between bg-[#F5F2EB]">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-xs border border-[#E6DFD3] ring-1 ring-[#264092]/10 bg-white p-1 shrink-0">
              <Image
                src="/assets/logo.png"
                alt="VidyaDhara AI Logo"
                fill
                className="object-contain p-0.5 rounded-full"
              />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#1A2233] font-editorial flex items-center gap-2">
                Ask VidyaDhara
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/20">
                  AI Assistant
                </span>
              </h3>
              <p className="text-[11px] text-[#64748B] font-sans">
                Official MoSPI manuals & guidelines
              </p>
            </div>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant popup"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#EEF2FB] text-[#64748B] hover:text-[#264092] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3.5 bg-[#FAF8F5]">
          {messages.map((m, idx) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={idx}
                className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-6 h-6 rounded-full bg-[#264092] text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                    <Bot className="w-3.5 h-3.5 text-[#FFA730]" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-[#264092] text-white rounded-br-xs shadow-xs'
                      : 'bg-white border border-[#E6DFD3] text-[#1A2233] rounded-bl-xs shadow-xs'
                  }`}
                >
                  <p className="leading-relaxed">{m.text}</p>

                  {m.formula && (
                    <div className="mt-2.5 p-2 rounded-xl bg-[#EEF2FB] border border-[#264092]/15 text-center font-mono text-[11px] text-[#264092] font-bold overflow-x-auto">
                      {m.formula}
                    </div>
                  )}

                  {m.code && (
                    <pre className="mt-2.5 p-2.5 rounded-xl bg-[#1A2233] text-[#FFA730] font-mono text-[10px] overflow-x-auto leading-relaxed border border-[#264092]/30">
                      <code>{m.code}</code>
                    </pre>
                  )}

                  {m.citation && (
                    <div className="mt-2.5 pt-2 border-t border-[#E6DFD3] flex items-center gap-1.5 text-[10px] text-[#64748B]">
                      <BookOpen className="w-3 h-3 text-[#F37023] shrink-0" />
                      <span className="italic truncate">{m.citation}</span>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-6 h-6 rounded-full bg-[#EEF2FB] text-[#264092] flex items-center justify-center shrink-0 mt-1 border border-[#264092]/20">
                    <User className="w-3.5 h-3.5 text-[#264092]" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-2 items-center text-xs text-[#64748B] pl-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#264092] animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#264092] animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#264092] animate-bounce [animation-delay:0.4s]" />
              <span className="text-[11px]">Searching MoSPI guidelines...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts & Input Area */}
        <div className="p-3 sm:p-4 bg-white border-t border-[#E6DFD3] space-y-2.5">
          {/* Suggested Prompts Scroll */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {suggestedPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#F5F2EB] hover:bg-[#EEF2FB] text-[#475569] hover:text-[#264092] whitespace-nowrap transition-colors shrink-0 border border-[#E6DFD3]"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.typeMessage || "Ask a statistical question..."}
              className="flex-1 px-3.5 py-2 text-xs bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl focus:outline-none focus:border-[#264092] focus:bg-white transition-all text-[#1A2233]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send question"
              className="w-9 h-9 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] disabled:opacity-40 text-white flex items-center justify-center transition-colors shadow-xs shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
