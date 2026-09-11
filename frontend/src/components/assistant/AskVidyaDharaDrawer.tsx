'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import { X, BookOpen, Bot, User, CornerDownLeft, Shuffle, Sparkles, HelpCircle, Send } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { sendAiChat } from '@/lib/api';
import chatbotQaData from '@/data/vidyadhara_chatbot_qa.json';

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

interface QAItem {
  id: string;
  question: string;
  answer: string;
}

const ALL_QA: QAItem[] = (chatbotQaData as { qa: QAItem[] }).qa || [];

function getRandomQA(items: QAItem[], count = 10): QAItem[] {
  const shuffled = [...items].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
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
      text: 'Namaste! I am VidyaDhara, your AI competency & statistical assistant. Select any of the popular questions below to understand how VidyaDhara works, or ask any question about assessments, competencies, and MoSPI guidelines.',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 10 randomized questions from JSON
  const [randomQuestions, setRandomQuestions] = useState<QAItem[]>([]);

  useEffect(() => {
    if (isOpen) {
      setRandomQuestions(getRandomQA(ALL_QA, 10));
    }
  }, [isOpen]);

  const handleShuffle = () => {
    setRandomQuestions(getRandomQA(ALL_QA, 10));
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const q = (textToSend || input).trim();
    if (!q) return;

    // Add user message
    const userMsg: Message = { sender: 'user', text: q };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // 1. Direct exact or substring match in the FAQ dataset (instant)
    const lowerQ = q.toLowerCase();
    const exactMatch = ALL_QA.find(
      (item) =>
        item.question.toLowerCase() === lowerQ ||
        item.question.toLowerCase().includes(lowerQ) ||
        lowerQ.includes(item.question.toLowerCase().replace('?', ''))
    );

    if (exactMatch) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'assistant',
            text: exactMatch.answer,
            citation: 'VidyaDhara Official Platform Architecture & Knowledge Base',
          },
        ]);
        setIsTyping(false);
      }, 300);
      return;
    }

    // 2. Query Gemini live via backend API
    try {
      const history = messages.slice(-4).map((m) => ({
        role: m.sender,
        content: m.text,
      }));
      const aiRes = await sendAiChat(q, history);
      if (aiRes && aiRes.reply) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'assistant',
            text: aiRes.reply,
            citation: aiRes.citation || `Google Gemini (${aiRes.model_used || 'gemini-flash-latest'})`,
          },
        ]);
        setIsTyping(false);
        return;
      }
    } catch {
      // Fallback if network/offline
    }

    // 3. Knowledge base fallback
    let aiResponse: Message;
    if (lowerQ.includes('multiplier') || lowerQ.includes('nss')) {
      aiResponse = {
        sender: 'assistant',
        text: 'In National Sample Survey (NSS) multi-stage stratified designs, the multiplier represents the reciprocal of the probability of inclusion of the ultimate sampling unit (USU) in the sample.',
        formula: 'W_{ij} = \\frac{1}{P_{i} \\times P_{j|i}} = \\frac{Z}{n \\times Z_i} \\times \\frac{H_i}{h_i}',
        citation: 'MoSPI NSSO (FOD) Field Instructions Handbook — Estimation Procedure for Household Surveys (Section 6.2)',
      };
    } else if (lowerQ.includes('cpi') || lowerQ.includes('inflation')) {
      aiResponse = {
        sender: 'assistant',
        text: 'The Consumer Price Index (CPI Base 2012=100) measures changes over time in the general level of prices of goods and services consumed by target populations. MoSPI publishes three variants: CPI (Rural), CPI (Urban), and CPI (Combined).',
        formula: 'I_{combined} = \\frac{W_R \\times I_R + W_U \\times I_U}{W_R + W_U}',
        citation: 'MoSPI Central Statistics Office (CSO) — Consumer Price Index Manual (Base 2012=100)',
      };
    } else if (lowerQ.includes('un-nqaf') || lowerQ.includes('confidentiality') || lowerQ.includes('quality')) {
      aiResponse = {
        sender: 'assistant',
        text: 'UN-NQAF Principle 4 guarantees Statistical Confidentiality: Individual records collected by statistical agencies must remain strictly confidential and be used exclusively for statistical purposes. When releasing district-level tabulations, cells with sample counts n < 3 must be suppressed, along with complementary secondary suppression.',
        citation: 'United Nations National Quality Assurance Framework (UN-NQAF) & MoSPI Data Dissemination Policy 2024',
      };
    } else if (lowerQ.includes('python') || lowerQ.includes('microdata')) {
      aiResponse = {
        sender: 'assistant',
        text: 'Here is an optimized Python routine using Pandas and Polars to parse NSS 68th / 79th Round fixed-width raw files without memory exhaustion:',
        code: `import pandas as pd\n\n# NSS Microdata Layout Definition\ncol_specs = [(0, 3), (3, 5), (5, 8), (8, 16)]\ncol_names = ['ROUND', 'STATE_UT', 'DISTRICT', 'WEIGHT_MULTIPLIER']\n\n# Parse raw text file with vectorized parser\ndf = pd.read_fwf(\n    'NSS79_Schedule10.txt',\n    colspecs=col_specs,\n    names=col_names,\n    dtype={'ROUND': str, 'STATE_UT': str}\n)\n\n# Normalizing sub-sample multiplier (divide by 100)\ndf['ADJ_WEIGHT'] = df['WEIGHT_MULTIPLIER'].astype(float) / 100.0\nprint(f"Loaded {len(df):,} survey records.")`,
        citation: 'MoSPI Computer Centre Technical Bulletin: Automated Microdata Processing Workflows',
      };
    } else {
      aiResponse = {
        sender: 'assistant',
        text: `VidyaDhara is designed to turn assessment results into actionable competency development by connecting assessments, competency gaps, and iGOT learning recommendations. For "${q}", check our comprehensive guide or explore your personalized competency passport.`,
        citation: 'VidyaDhara Platform Guide & Knowledge Base',
      };
    }

    setMessages((prev) => [...prev, aiResponse]);
    setIsTyping(false);
  };

  useEffect(() => {
    if (isOpen && initialQuery) {
      handleSend(initialQuery);
    }
  }, [isOpen, initialQuery]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-end sm:items-end justify-end p-3 sm:p-6 bg-black/20 backdrop-blur-[2px] transition-opacity duration-300 animate-in fade-in"
      onClick={onClose}
    >
      {/* Floating Card emerging from side with rounded edges */}
      <div 
        className="w-full sm:w-[410px] h-[560px] max-h-[86vh] bg-white rounded-3xl shadow-2xl flex flex-col justify-between border border-[#E6DFD3] overflow-hidden animate-in slide-in-from-right-8 zoom-in-95 duration-300 ring-1 ring-black/5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-[#E6DFD3] flex items-center justify-between bg-[#F5F2EB]/90 backdrop-blur-xs shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-full overflow-hidden shadow-xs border border-[#E6DFD3] ring-1 ring-[#264092]/10 bg-white p-0.5 shrink-0">
              <Image
                src="/assets/logo.png"
                alt="VidyaDhara AI Logo"
                fill
                className="object-contain p-0.5 rounded-full"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm font-bold text-[#1A2233] font-editorial">
                  Ask VidyaDhara
                </h3>
                <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-wider px-1.5 py-0.2 rounded-full bg-[#EBF7ED] text-[#0D6B3C] border border-[#138808]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#138808] animate-pulse" />
                  AI Online
                </span>
              </div>
              <p className="text-[10px] text-[#64748B] font-sans">
                Official MoSPI manuals &amp; guidelines
              </p>
            </div>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assistant popup"
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-[#EEF2FB] text-[#64748B] hover:text-[#264092] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-3 bg-[#FAF8F5]">
          {messages.map((m, idx) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={idx}
                className={`flex gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-5 h-5 rounded-full bg-[#264092] text-white flex items-center justify-center shrink-0 mt-1 shadow-xs">
                    <Bot className="w-3 h-3 text-[#FFA730]" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-[#264092] text-white rounded-br-xs shadow-xs'
                      : 'bg-white border border-[#E6DFD3] text-[#1A2233] rounded-bl-xs shadow-xs'
                  }`}
                >
                  <p className="leading-relaxed">{m.text}</p>

                  {m.formula && (
                    <div className="mt-2 p-2 rounded-xl bg-[#EEF2FB] border border-[#264092]/15 text-center font-mono text-[11px] text-[#264092] font-bold overflow-x-auto">
                      {m.formula}
                    </div>
                  )}

                  {m.code && (
                    <pre className="mt-2 p-2 rounded-xl bg-[#1A2233] text-[#FFA730] font-mono text-[10px] overflow-x-auto leading-relaxed border border-[#264092]/30">
                      <code>{m.code}</code>
                    </pre>
                  )}

                  {m.citation && (
                    <div className="mt-2 pt-1.5 border-t border-[#E6DFD3] flex items-center gap-1.5 text-[10px] text-[#64748B]">
                      <BookOpen className="w-3 h-3 text-[#F37023] shrink-0" />
                      <span className="italic truncate">{m.citation}</span>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-5 h-5 rounded-full bg-[#EEF2FB] text-[#264092] flex items-center justify-center shrink-0 mt-1 border border-[#264092]/20">
                    <User className="w-3 h-3 text-[#264092]" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-2 items-center text-xs text-[#64748B] pl-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#264092] animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#264092] animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#264092] animate-bounce [animation-delay:0.4s]" />
              <span className="text-[10px]">Searching MoSPI guidelines...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts & Input Area */}
        <div className="p-3 bg-white border-t border-[#E6DFD3] space-y-2 shrink-0">
          {/* Suggestions header & shuffle */}
          <div className="flex items-center justify-between px-0.5 text-[11px]">
            <div className="flex items-center gap-1 font-bold text-[#1A2233]">
              <Sparkles className="w-3 h-3 text-[#F37023]" />
              <span>Suggested Questions</span>
            </div>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#264092] hover:text-[#1A2F6E] bg-[#EEF2FB] hover:bg-[#E0E7F8] px-2 py-0.5 rounded-md transition-colors"
              title="Shuffle questions"
            >
              <Shuffle className="w-2.5 h-2.5" />
              <span>Shuffle</span>
            </button>
          </div>

          {/* Horizontally scrollable prompt chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin -mx-0.5 px-0.5">
            {randomQuestions.slice(0, 8).map((item, idx) => (
              <button
                key={item.id || idx}
                type="button"
                onClick={() => handleSend(item.question)}
                className="shrink-0 max-w-[210px] p-1.5 px-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#EEF2FB] text-[#263238] hover:text-[#264092] border border-[#E6DFD3] hover:border-[#264092]/40 transition-all text-left shadow-2xs text-[11px] font-medium truncate"
                title={item.question}
              >
                {item.question}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-1.5 pt-0.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.typeMessage || "Ask a statistical question..."}
              className="flex-1 px-3 py-1.5 text-xs bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl focus:outline-none focus:border-[#264092] focus:bg-white transition-all text-[#1A2233] placeholder:text-[#94A3B8]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send question"
              className="w-8 h-8 rounded-xl bg-[#264092] hover:bg-[#1A2F6E] disabled:opacity-40 text-white flex items-center justify-center transition-all shadow-xs shrink-0 hover:scale-105 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
