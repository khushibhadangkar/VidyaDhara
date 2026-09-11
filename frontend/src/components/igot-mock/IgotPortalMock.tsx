'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Home, 
  Compass, 
  ShoppingBag, 
  BookOpen, 
  Award, 
  MessageSquare, 
  Calendar, 
  ChevronDown, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Download,
  Filter,
  X,
  ExternalLink
} from 'lucide-react';
import IgotIntegrationModal from './IgotIntegrationModal';

export type IgotTab = 'home' | 'my-learning' | 'explore' | 'passbook' | 'events';

interface IgotPortalMockProps {
  onLaunchVidyadhara: (targetScreen?: string) => void;
}

export default function IgotPortalMock({ onLaunchVidyadhara }: IgotPortalMockProps) {
  const [activeTab, setActiveTab] = useState<IgotTab>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // Default to dark theme matching Screenshot 1
  const [isIntegrationModalOpen, setIsIntegrationModalOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showBotPopup, setShowBotPopup] = useState(false);
  const [learningSubTab, setLearningSubTab] = useState<'contents' | 'events'>('contents');
  const [learningFilter, setLearningFilter] = useState<'in-progress' | 'completed' | 'unenrolled'>('in-progress');
  const [passbookFilter, setPassbookFilter] = useState<'all' | 'behavioural' | 'functional' | 'domain'>('all');

  // Exact sampled colors from the real iGOT screenshot
  const bgMain = isDarkMode ? 'bg-[#192032] text-white' : 'bg-[#F4F6F9] text-slate-900';
  const bgHeader = isDarkMode ? 'bg-[#1e2134] border-[#2c324b]' : 'bg-white border-slate-200';
  const bgSidebar = isDarkMode ? 'bg-[#1d2033] border-[#2c324b]' : 'bg-white border-slate-200';
  const bgCard = isDarkMode ? 'bg-[#1e2134] border-[#282f48]' : 'bg-white border-slate-200';

  return (
    <div className={`min-h-screen flex flex-col font-sans select-none ${bgMain}`}>

      {/* Discreet Presenter Showcase Bar */}
      <div className="bg-[#121624] text-white px-4 py-1.5 flex items-center justify-between text-[11px] border-b border-blue-500/20 z-30">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-slate-200">
            iGOT Karmayogi Bharat <span className="text-slate-400 font-normal">(Official Portal Replica)</span>
          </span>
          <span className="text-slate-600 hidden sm:inline">|</span>
          <span className="text-amber-300 hidden sm:inline">
            MoSPI Cadre Specialization (VidyaDhara) Connected
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsIntegrationModalOpen(true)}
            className="flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-400/30 font-medium transition-colors cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>Showcase: How VidyaDhara Fits In</span>
          </button>

          <button
            onClick={() => onLaunchVidyadhara('home')}
            className="flex items-center gap-1 px-3 py-0.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-xs cursor-pointer"
          >
            <span>Launch VidyaDhara Hub</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. TOP HEADER - EXACT REPLICA OF SCREENSHOT                               */}
      {/* ========================================================================= */}
      <header className={`h-14 px-4 flex items-center justify-between border-b sticky top-0 z-20 transition-colors ${bgHeader}`}>
        {/* Left: Logo & Hamburger */}
        <div className="flex items-center gap-3">
          <div 
            className="cursor-pointer flex items-center" 
            onClick={() => setActiveTab('home')}
          >
            <Image
              src="/assets/real_igot/extracted/header_logo.png"
              alt="कर्मयोगी भारत"
              width={140}
              height={30}
              className="object-contain"
              priority
            />
          </div>

          <button 
            type="button" 
            className={`p-1.5 rounded-md ${isDarkMode ? 'text-slate-300 hover:bg-slate-700/40' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Center: Search Bar with Orange Ring Outline matching screenshot */}
        <div className="flex-1 max-w-lg mx-6 hidden md:block">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search Anything..."
              className="w-full h-9 pl-9 pr-20 rounded-full text-xs bg-[#191e30] border border-[#f97316] text-white placeholder-slate-400 outline-none focus:ring-1 focus:ring-[#f97316]"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3" />
            <button className="absolute right-1 px-3 py-1 rounded-full bg-[#1e2338] hover:bg-[#282f4c] text-white text-[11px] font-medium transition-colors">
              Search
            </button>
          </div>
        </div>

        {/* Right: Language, Theme, Bell with 9+, Profile Avatar */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="flex items-center gap-1 text-xs text-slate-300 font-medium px-2 py-1 rounded cursor-pointer hover:bg-slate-700/30">
            <span className="text-[11px]">文A</span>
            <span>EN</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1.5 rounded-full text-slate-300 hover:bg-slate-700/30 transition-colors"
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Bell Icon with 9+ badge */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-1.5 rounded-full text-slate-300 hover:bg-slate-700/30 transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[8px] font-black flex items-center justify-center">
                9+
              </span>
            </button>

            {/* Notification Dropdown showing MoSPI Cadre Handshake */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-[#1e2134] text-white border border-slate-700 shadow-2xl p-4 space-y-3 z-50 animate-in fade-in">
                <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                  <span className="text-xs font-bold">Notifications (9+)</span>
                  <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
                </div>

                <div 
                  onClick={() => {
                    setShowNotifications(false);
                    onLaunchVidyadhara('home');
                  }}
                  className="p-2.5 rounded-xl bg-blue-950/60 border border-blue-500/40 hover:bg-blue-900/60 cursor-pointer space-y-1 transition-colors"
                >
                  <div className="flex items-center justify-between text-[10px] text-amber-300 font-bold">
                    <span>MoSPI Cadre Specialization</span>
                    <span>Just Now</span>
                  </div>
                  <p className="text-xs font-semibold text-white">
                    VidyaDhara Competency Engine Ready
                  </p>
                  <p className="text-[10px] text-slate-300">
                    Official SSS/ISS Adaptive IRT Assessment and Course Pathways are linked. Click to launch.
                  </p>
                </div>

                <div className="p-2 rounded-xl bg-slate-800/40 text-[11px] text-slate-300 space-y-0.5">
                  <div className="font-semibold text-white">Importance of Surya Namaskar</div>
                  <div className="text-[10px] text-slate-400">14% completed · Resume your module</div>
                </div>
              </div>
            )}
          </div>

          {/* Profile Circle MR with verified green checkmark */}
          <div className="flex items-center pl-1">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-[#1b5e20] text-white text-xs font-bold flex items-center justify-center border border-emerald-400">
                MR
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#1e2134] rounded-full flex items-center justify-center text-[7px] text-white font-bold">
                ✓
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. BODY: LEFT SIDEBAR + MAIN CANVAS                                       */}
      {/* ========================================================================= */}
      <div className="flex flex-1">
        
        {/* Exact Replica Left Sidebar matching screenshot */}
        <aside className={`w-52 shrink-0 border-r flex flex-col justify-between p-3 select-none ${bgSidebar}`}>
          <div className="space-y-1">
            {/* Home (Active rounded pill) */}
            <button
              onClick={() => setActiveTab('home')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'home'
                  ? 'bg-[#d2d3d5] text-[#1d2033] font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/30'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>

            {/* Explore Content */}
            <button
              onClick={() => setActiveTab('explore')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'explore'
                  ? 'bg-[#d2d3d5] text-[#1d2033] font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/30'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Explore Content</span>
            </button>

            {/* Marketplace */}
            <button
              onClick={() => setActiveTab('explore')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700/30 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Marketplace</span>
            </button>

            {/* My Learning */}
            <button
              onClick={() => setActiveTab('my-learning')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'my-learning'
                  ? 'bg-[#d2d3d5] text-[#1d2033] font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/30'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>My Learning</span>
            </button>

            {/* Learner Passbook */}
            <button
              onClick={() => setActiveTab('passbook')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'passbook'
                  ? 'bg-[#d2d3d5] text-[#1d2033] font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/30'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Learner Passbook</span>
            </button>

            {/* Discuss */}
            <button
              onClick={() => setActiveTab('home')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700/30 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Discuss</span>
            </button>

            {/* Events */}
            <button
              onClick={() => setActiveTab('events')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'events'
                  ? 'bg-[#d2d3d5] text-[#1d2033] font-bold shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/30'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Events</span>
            </button>

            {/* View More */}
            <button
              onClick={() => setActiveTab('home')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700/30 cursor-pointer"
            >
              <span className="font-bold tracking-widest text-xs">•••</span>
              <span>View More</span>
            </button>

            {/* Cadre Extension Item (Seamlessly fitting into iGOT) */}
            <div className="pt-2">
              <button
                onClick={() => onLaunchVidyadhara('home')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-amber-300 bg-blue-950/40 border border-blue-500/30 hover:bg-blue-900/40 transition-colors cursor-pointer"
                title="MoSPI Cadre Specialization"
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  <span className="truncate">VidyaDhara MoSPI</span>
                </div>
                <span className="text-[8px] bg-amber-400 text-slate-950 px-1 rounded font-bold">
                  CADRE
                </span>
              </button>
            </div>
          </div>

          {/* Bottom Sidebar matching screenshot */}
          <div className="space-y-3 pt-3 border-t border-slate-700/60">
            <div className="space-y-1 px-1">
              <div className="text-[11px] font-semibold text-slate-400 flex items-center justify-between">
                <span>My Achievements</span>
                <ChevronDown className="w-3 h-3" />
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-300 pt-1">
                <span className="text-amber-400">🏆</span>
                <div>
                  <div className="text-slate-400 text-[9px]">Your Current Rank is</div>
                  <div className="font-bold text-white">9th Rank</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-300 pt-1">
                <span className="text-blue-400">📖</span>
                <div>
                  <div className="text-slate-400 text-[9px]">Learning Hours</div>
                  <div className="font-bold text-white">8h 24m</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-300 pt-1">
                <span className="text-emerald-400">🪙</span>
                <div>
                  <div className="text-slate-400 text-[9px]">Karma Points</div>
                  <div className="font-bold text-white">76 Karma Points</div>
                </div>
              </div>
            </div>

            {/* Download App pill */}
            <button className="w-full py-1.5 px-3 rounded-lg bg-[#14264e] hover:bg-[#1a3266] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <Download className="w-3.5 h-3.5 text-blue-300" />
              <span>Download App</span>
            </button>
          </div>
        </aside>

        {/* ========================================================================= */}
        {/* 3. MAIN DASHBOARD CONTENT                                                 */}
        {/* ========================================================================= */}
        <main className="flex-1 overflow-y-auto p-5 space-y-6 max-w-[1350px]">
          
          {/* ========================================================================= */}
          {/* TAB 1: HOME (Exact replica of Screenshot 1)                               */}
          {/* ========================================================================= */}
          {activeTab === 'home' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              
              {/* Row 1: The Banners matching Screenshot 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                {/* Left Banner: 1.7 Crore */}
                <div className="lg:col-span-9 rounded-2xl overflow-hidden shadow-sm relative">
                  <div className="relative w-full h-[120px] sm:h-[135px]">
                    <Image
                      src="/assets/real_igot/extracted/banner_1_7_crore.png"
                      alt="1.7 Crore+ Users Onboarded"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  {/* Pagination dots below banner matching screenshot */}
                  <div className="flex items-center gap-1.5 pt-2 pl-1">
                    <span className="w-5 h-1.5 rounded-full bg-white" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  </div>
                </div>

                {/* Right Banner Card: AI Daksh Badge & Competency Program */}
                <div className="lg:col-span-3 rounded-2xl overflow-hidden shadow-sm">
                  <div className="relative w-full h-[120px] sm:h-[135px]">
                    <Image
                      src="/assets/real_igot/extracted/banner_ai_daksh.png"
                      alt="AI Daksh Badge and Competency Program"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  {/* Invisible spacer for dot alignment */}
                  <div className="h-3.5" />
                </div>
              </div>

              {/* Row 2: "Welcome Back," heading matching screenshot */}
              <div className="pt-1">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Welcome Back,
                </h2>
              </div>

              {/* Row 3: The 2 Cards matching Screenshot 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                
                {/* Left Card: Continue Where You Had Left (7 cols) */}
                <div className={`lg:col-span-7 rounded-2xl p-5 border shadow-sm space-y-4 ${bgCard}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Continue Where You Had Left</span>
                    <button 
                      onClick={() => setActiveTab('my-learning')}
                      className="text-[11px] px-3 py-0.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors"
                    >
                      View All
                    </button>
                  </div>

                  {/* Surya Namaskar module */}
                  <div className="flex items-center justify-between gap-4 pt-1">
                    <div className="flex items-center gap-3">
                      {/* Circular Progress 14% */}
                      <div className="w-12 h-12 rounded-full border-2 border-slate-500 border-t-white flex items-center justify-center text-xs font-bold text-white shrink-0">
                        14%
                      </div>

                      <div className="space-y-0.5">
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-700/80 text-slate-300 font-medium inline-block">
                          In Progress
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-white">
                          Importance of Surya Namaskar (English)
                        </h4>
                        <p className="text-[10px] text-slate-400">
                          Morarji Desai National Institute of Yoga (MDNIY)
                        </p>
                      </div>
                    </div>

                    <button className="px-4 py-1.5 rounded-md bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold shadow-xs transition-colors shrink-0">
                      Resume
                    </button>
                  </div>
                </div>

                {/* Right Card: Weekly Claps (5 cols) */}
                <div className={`lg:col-span-5 rounded-2xl p-5 border shadow-sm space-y-3 ${bgCard}`}>
                  <div className="space-y-0.5">
                    <h3 className="text-xs font-bold text-white">Weekly Claps</h3>
                    <div className="text-[10px] text-slate-400 font-medium">
                      Mon, 17 Aug - Sun, 13 Sep
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    This is a fun way to track your engagement on the platform. It reflects your commitment and activity level. <span className="text-blue-400 font-semibold cursor-pointer">Know More</span>
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">👏</span>
                      <div>
                        <div className="text-xs font-bold text-white">0 Weeks</div>
                      </div>
                    </div>

                    {/* W1, W2, W3, W4 circles */}
                    <div className="flex items-center gap-3">
                      {['W1', 'W2', 'W3'].map((w) => (
                        <div key={w} className="text-center space-y-0.5">
                          <div className="text-[9px] text-slate-400">{w}</div>
                          <div className="w-5 h-5 rounded-full border border-slate-600 flex items-center justify-center text-[9px] text-slate-500">
                            ✕
                          </div>
                        </div>
                      ))}
                      <div className="text-center space-y-0.5">
                        <div className="text-[9px] text-amber-400 font-bold">W4</div>
                        <div className="w-5 h-5 rounded-full border-2 border-amber-400 flex items-center justify-center text-[9px] text-amber-400">
                          •
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: MY LEARNING (Exact replica of Screenshot 2)                        */}
          {/* ========================================================================= */}
          {activeTab === 'my-learning' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <h2 className="text-lg font-bold text-white">My Learning</h2>

              {/* Subtabs: Contents | Events */}
              <div className="flex items-center gap-6 border-b border-slate-700 text-xs font-bold">
                <button
                  onClick={() => setLearningSubTab('contents')}
                  className={`pb-2.5 transition-colors relative ${
                    learningSubTab === 'contents' ? 'text-blue-400' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>Contents</span>
                  {learningSubTab === 'contents' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setLearningSubTab('events')}
                  className={`pb-2.5 transition-colors ${
                    learningSubTab === 'events' ? 'text-blue-400' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Events
                </button>
              </div>

              {/* Filter pills: In Progress | Completed | Unenrolled */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLearningFilter('in-progress')}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold ${
                    learningFilter === 'in-progress'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  In Progress
                </button>
                <button
                  onClick={() => setLearningFilter('completed')}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold ${
                    learningFilter === 'completed'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Completed
                </button>
                <button
                  onClick={() => setLearningFilter('unenrolled')}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold ${
                    learningFilter === 'unenrolled'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Unenrolled
                </button>
              </div>

              {/* Course cards grid matching Screenshot 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    title: 'Importance of Surya Namaskar (English)',
                    dept: 'By Morarji Desai...',
                    time: '17m 32s',
                    progress: 14,
                    btn: 'Resume',
                    img: '/assets/real_igot/extracted/my_learning_cards_grid.png',
                  },
                  {
                    title: 'AI in Government: Transforming Public...',
                    dept: 'By Indian Institute of...',
                    time: '1h 16m',
                    progress: 0,
                    btn: 'Start',
                  },
                  {
                    title: 'आर्टिफिशियल इंटेलिजेंस की मूल बातें: सीखना...',
                    dept: 'By Microsoft',
                    time: '1h 34m',
                    progress: 0,
                    btn: 'Start',
                  },
                  {
                    title: 'Introduction to Artificial Intelligence',
                    dept: 'By Indian Institute of...',
                    time: '1h 2m',
                    progress: 0,
                    btn: 'Start',
                  },
                  {
                    title: 'Core Areas of Artificial Intelligence',
                    dept: 'By Indian Institute of...',
                    time: '45m 49s',
                    progress: 0,
                    btn: 'Start',
                  },
                  {
                    title: 'सुशासन में एआई नैतिकता',
                    dept: 'By Wadhwani...',
                    time: '1h 13m',
                    progress: 0,
                    btn: 'Start',
                  },
                ].map((c, i) => (
                  <div key={i} className={`p-4 rounded-xl border shadow-xs flex flex-col justify-between space-y-3 ${bgCard}`}>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                          Course
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                          Beginner
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white line-clamp-2">{c.title}</h4>
                      <p className="text-[10px] text-slate-400">{c.dept}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
                      <span className="text-[10px] text-slate-400">{c.progress}%</span>
                      <button className="px-3 py-1 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold">
                        {c.btn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 3: EXPLORE CONTENT (Exact replica of Screenshot 3)                    */}
          {/* ========================================================================= */}
          {activeTab === 'explore' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 animate-in fade-in duration-150">
              {/* Left filter checkboxes matching Screenshot 3 */}
              <div className="md:col-span-3 space-y-3">
                <div className={`p-4 rounded-xl border space-y-3 ${bgCard}`}>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-400">Categories</span>
                    {['Administration(1)', 'Heavy Industry(1)', 'Poverty Alleviation(1)', 'Official Statistics (MoSPI)'].map((cat, i) => (
                      <label key={i} className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input type="checkbox" defaultChecked={i === 3} className="rounded border-slate-700 text-blue-600" />
                        <span>{cat}</span>
                      </label>
                    ))}
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-700/60">
                    <span className="text-[11px] font-bold text-slate-400">Ratings</span>
                    {['4.5 & Above (5338)', '4.0 & Above (8351)', '3.5 & Above (8396)', '3.0 & Above (8462)'].map((r, i) => (
                      <label key={i} className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input type="checkbox" className="rounded border-slate-700 text-blue-600" />
                        <span>{r}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right courses list matching Screenshot 3 */}
              <div className="md:col-span-9 space-y-3">
                {[
                  {
                    title: 'Understanding the Defence Export Import Portal',
                    dept: 'By National Academy of Defence Production (NADP) Nagpur',
                    level: 'Beginner',
                  },
                  {
                    title: 'रिमांड की अवधारणा एवं विधिक प्रावधान',
                    dept: 'By Uttar Pradesh Police, Training Directorate',
                    level: 'Beginner',
                  },
                  {
                    title: 'Disciplinary Proceedings in Government Service',
                    dept: 'By Defence Accounts Department (DAD)',
                    level: 'Intermediate',
                  },
                ].map((item, idx) => (
                  <div key={idx} className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${bgCard}`}>
                    <div className="space-y-1">
                      <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                        {item.level}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-[11px] text-slate-400">{item.dept}</p>
                    </div>

                    <button className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shrink-0">
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 4: LEARNER PASSBOOK (Exact replica of Screenshot 4)                   */}
          {/* ========================================================================= */}
          {activeTab === 'passbook' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 animate-in fade-in duration-150">
              {/* Left Blue Card matching Screenshot 4 */}
              <div className="md:col-span-4 rounded-2xl p-6 bg-[#1846A3] text-white space-y-5 shadow-lg">
                <div>
                  <h3 className="text-lg font-bold">Learner Passbook</h3>
                  <p className="text-[10px] text-blue-200 mt-0.5">Civil Services Competency Record</p>
                </div>

                <div className="space-y-0.5">
                  <div className="text-xs text-blue-200">My Competencies</div>
                  <div className="text-4xl font-extrabold">10</div>
                </div>

                <div className="space-y-3 pt-3 border-t border-blue-400/30">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>Behavioural</span>
                      <span>6</span>
                    </div>
                    <div className="text-[9px] text-blue-200">Competency Sub Theme: 8 · Content Consumed: 9</div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>Functional</span>
                      <span>3</span>
                    </div>
                    <div className="text-[9px] text-blue-200">Competency Sub Theme: 5 · Content Consumed: 7</div>
                  </div>

                  {/* MoSPI Cadre Integration badge */}
                  <div className="p-2.5 rounded-xl bg-white/10 border border-white/20">
                    <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                      <span>Domain (MoSPI Cadre)</span>
                      <span>4</span>
                    </div>
                    <div className="text-[9px] text-blue-100">
                      Verified via VidyaDhara Adaptive Assessments
                    </div>
                  </div>
                </div>
              </div>

              {/* Right stamped tiles matching Screenshot 4 */}
              <div className="md:col-span-8 space-y-3">
                <div className="flex items-center gap-4 text-xs font-bold border-b border-slate-700 pb-2">
                  <span className="text-white">All</span>
                  <span className="text-slate-400">Behavioural</span>
                  <span className="text-slate-400">Functional</span>
                  <span className="text-slate-400">Domain</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      title: 'Digital Fluency',
                      stamp: 'FUNCTIONAL',
                      stampClass: 'text-red-400 border-red-500',
                      courses: 2,
                      tags: ['Digital Tools (MS Office)', 'AI/ML tools'],
                    },
                    {
                      title: 'Personal Effectiveness',
                      stamp: 'BEHAVIOURAL',
                      stampClass: 'text-red-400 border-red-500',
                      courses: 1,
                      tags: ['Stress Management'],
                    },
                    {
                      title: 'Collaboration',
                      stamp: 'BEHAVIOURAL',
                      stampClass: 'text-red-400 border-red-500',
                      courses: 1,
                      tags: ['Relationship Management'],
                    },
                    {
                      title: 'Collaborative Leadership',
                      stamp: 'BEHAVIOURAL',
                      stampClass: 'text-red-400 border-red-500',
                      courses: 1,
                      tags: ['Conflict Management'],
                    },
                    {
                      title: 'Sample Survey Design & Stratification',
                      stamp: 'MoSPI VERIFIED',
                      stampClass: 'text-emerald-400 border-emerald-500 bg-emerald-950/20',
                      courses: 3,
                      tags: ['Complex Variance', 'UN-NQAF'],
                    },
                    {
                      title: 'Python for Microdata Analysis',
                      stamp: 'MoSPI VERIFIED',
                      stampClass: 'text-emerald-400 border-emerald-500 bg-emerald-950/20',
                      courses: 2,
                      tags: ['Fixed-Width Microdata', 'CAPI'],
                    },
                  ].map((card, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border flex flex-col justify-between space-y-2 relative overflow-hidden ${bgCard}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-white">{card.title} »»</h4>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <BookOpen className="w-3 h-3 text-blue-400" />
                            <span>{card.courses}</span>
                          </span>
                        </div>

                        {/* Stamped Badge matching screenshot */}
                        <div className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase tracking-wider transform rotate-[-8deg] ${card.stampClass}`}>
                          {card.stamp}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {card.tags.map((t, i) => (
                          <span key={i} className="text-[9px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 5: EVENTS (Exact replica of Screenshot 5)                             */}
          {/* ========================================================================= */}
          {activeTab === 'events' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              {/* Webinar Banner matching Screenshot 5 */}
              <div className="rounded-2xl overflow-hidden shadow-sm">
                <div className="relative w-full h-[150px] sm:h-[180px]">
                  <Image
                    src="/assets/real_igot/extracted/karmayogi_talks_banner.png"
                    alt="Karmayogi Talks Webinar"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Browse Categories */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-300">Browse Events By Categories</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['Sadhana Saptah', 'Samuhik Charcha - NLW 2026', 'Karmayogi Talks', 'All Events'].map((cat, i) => (
                    <div key={i} className={`p-3 rounded-xl border text-center text-xs font-semibold cursor-pointer hover:border-blue-500 ${bgCard}`}>
                      {cat}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================================= */}
      {/* 4. EXACT FLOATING ROBOT BOT MATCHING SCREENSHOT                           */}
      {/* ========================================================================= */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setShowBotPopup(!showBotPopup)}
          title="Karmayogi AI Assistant"
          className="w-13 h-13 rounded-full overflow-hidden shadow-2xl transition-transform hover:scale-105 cursor-pointer relative border-2 border-white/20"
        >
          <Image
            src="/assets/real_igot/extracted/floating_bot.png"
            alt="Karmayogi Bot"
            width={52}
            height={52}
            className="object-cover"
          />
        </button>

        {/* Bot Dialogue Box popping up VidyaDhara Handshake */}
        {showBotPopup && (
          <div className="absolute bottom-16 right-0 w-80 p-4 rounded-2xl bg-[#1e2134] text-white border border-blue-500/40 shadow-2xl space-y-3 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Karmayogi Bharat Assistant</span>
              </span>
              <button onClick={() => setShowBotPopup(false)} className="text-slate-400 hover:text-white text-xs">✕</button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Namaste Officer Ananya Sharma! Your MoSPI Subordinate Statistical Service (SSS) profile has a dedicated <strong>VidyaDhara Cadre Hub</strong> active with adaptive assessments and learning pathways.
            </p>

            <button
              onClick={() => {
                setShowBotPopup(false);
                onLaunchVidyadhara('home');
              }}
              className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Open VidyaDhara Cadre Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Integration Blueprint Walkthrough Modal */}
      <IgotIntegrationModal
        isOpen={isIntegrationModalOpen}
        onClose={() => setIsIntegrationModalOpen(false)}
        onLaunchVidyadhara={() => {
          setIsIntegrationModalOpen(false);
          onLaunchVidyadhara('home');
        }}
      />
    </div>
  );
}
