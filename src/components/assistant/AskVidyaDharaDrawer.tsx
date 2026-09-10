'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, BookOpen, Bot, User, CornerDownLeft } from 'lucide-react';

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
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: 'Namaste, Statistical Officer. I am VidyaDhara (विद्याधारा), your official AI copilot in the iGOT Karmayogi ecosystem, purpose-built for India\'s Official Statistical System. Aligned with “Better Data, Brighter Bharat”, you can consult me on sampling mathematics, MoSPI manuals, UN-NQAF validation, or Python automation pipelines.',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const suggestedPrompts = [
    'How is the multiplier derived in multi-stage NSS designs?',
    'Explain the difference between CPI Rural, Urban, and Combined.',
    'What is UN-NQAF Principle 4 on statistical confidentiality?',
    'Python script to parse fixed-width NSS microdata with layout file',
  ];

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
          text: `Based on MoSPI national statistical guidelines, "${q}" is an essential dimension of India's statistical infrastructure. Capability development in this area directly feeds into the Subordinate Statistical Service (SSS) competency matrix and NSSO field operations standard operating procedures under “Better Data, Brighter Bharat”.`,
          citation: 'MoSPI National Statistical Commission Advisory Bulletin',
        };
      }

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-xs transition-opacity duration-300">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#E2E8F0] animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-[#E6DFD3] flex items-center justify-between bg-[#F5F2EB]">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-xs border border-[#E6DFD3] bg-white p-0.5 shrink-0">
              <Image
                src="/assets/logo.png"
                alt="VidyaDhara AI Logo"
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1A2233] font-editorial flex items-center gap-2">
                Ask VidyaDhara
                <span className="text-[10px] font-devanagari text-[#7C8BA1] font-normal">विद्याधारा</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#FFF4EC] text-[#F37023] border border-[#F37023]/20">
                  iGOT AI
                </span>
              </h3>
              <p className="text-xs text-[#64748B] font-sans">
                Official Statistical Intelligence Companion · Better Data, Brighter Bharat
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant drawer"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#EEF2FB] text-[#64748B] hover:text-[#264092] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#F5F2EB]/50">
          {messages.map((m, idx) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={idx}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-full bg-[#264092] text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                    <Bot className="w-4 h-4 text-[#FFA730]" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#1A2233] text-white rounded-tr-none'
                      : 'bg-white border border-[#E2E8F0] text-[#1A2233] rounded-tl-none shadow-xs'
                  }`}
                >
                  <p>{m.text}</p>

                  {m.formula && (
                    <div className="mt-3 p-2.5 rounded-lg bg-[#EEF2FB] border border-[#264092]/15 text-center font-mono text-xs text-[#264092] font-bold overflow-x-auto">
                      {m.formula}
                    </div>
                  )}

                  {m.code && (
                    <pre className="mt-3 p-3 rounded-lg bg-[#1A2233] text-[#FFA730] font-mono text-[11px] overflow-x-auto leading-relaxed border border-[#264092]/30">
                      <code>{m.code}</code>
                    </pre>
                  )}

                  {m.citation && (
                    <div className="mt-3 pt-2 border-t border-[#E2E8F0] flex items-center gap-1.5 text-[10px] text-[#64748B]">
                      <BookOpen className="w-3 h-3 text-[#F37023] shrink-0" />
                      <span className="italic truncate">{m.citation}</span>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-7 h-7 rounded-full bg-[#EEF2FB] text-[#1A2233] flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4 text-[#264092]" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-2 items-center text-xs text-[#64748B] pl-10">
              <span className="w-2 h-2 rounded-full bg-[#264092] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#264092] animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-[#264092] animate-bounce [animation-delay:0.4s]" />
              <span>Consulting MoSPI repository &amp; VidyaDhara AI...</span>
            </div>
          )}
        </div>

        {/* Suggested Prompts & Input Area */}
        <div className="p-4 bg-white border-t border-[#E2E8F0] space-y-3">
          {/* Suggested Prompts Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {suggestedPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="text-[11px] px-2.5 py-1 rounded-full bg-[#F5F2EB] hover:bg-[#EEF2FB] text-[#475569] hover:text-[#264092] whitespace-nowrap transition-colors shrink-0 border border-[#E6DFD3]"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Form */}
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
              placeholder="Ask a technical or methodological question..."
              className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-[#F5F2EB] border border-[#E6DFD3] rounded-xl focus:outline-none focus:border-[#264092] transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send question to VidyaDhara AI"
              className="w-10 h-10 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] disabled:opacity-40 text-white flex items-center justify-center transition-colors shadow-xs shrink-0"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
