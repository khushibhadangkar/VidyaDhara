'use client';

import React, { useState, useEffect } from 'react';
import { useUser, User } from '@/context/UserContext';
import { ShieldCheck, UserCircle, LogIn, Briefcase, Building2 } from 'lucide-react';
import Image from 'next/image';
import SecurityPrivacyCard from '@/components/common/SecurityPrivacyCard';

export default function LoginScreen() {
  const { setActiveUser } = useUser();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/auth/users')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.users) {
          setUsers(data.users);
          if (data.users.length > 0) {
            setSelectedUserId(data.users[0].id);
          }
        }
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to load users', err);
        setIsLoading(false);
      });
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== 'demo123') {
      setError('Invalid demo password. Please use demo123');
      return;
    }

    const user = users.find(u => u.id === selectedUserId);
    if (user) {
      setActiveUser(user);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F2EB] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#264092] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2EB] flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 items-center">
        {/* Left side: Login Form */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#E6DFD3]">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#EEF2FB] rounded-full flex items-center justify-center">
                <Image src="/assets/emblem.png" alt="Emblem" width={40} height={40} />
              </div>
            </div>
            <h1 className="text-2xl font-editorial font-bold text-[#1A2233]">VidyaDhara Portal</h1>
            <p className="text-sm text-[#64748B] mt-2">Mission Karmayogi Assessment Prototype</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
                {error}
              </div>
            )}
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A2233] uppercase tracking-wider">Demo Employee</label>
              <div className="relative">
                <select
                  value={selectedUserId}
                  onChange={(e) => setSelectedUserId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl text-sm font-semibold text-[#1A2233] focus:ring-2 focus:ring-[#264092] outline-none appearance-none"
                >
                  {users.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name} — {u.designation}
                    </option>
                  ))}
                </select>
                <UserCircle className="w-5 h-5 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#1A2233] uppercase tracking-wider">Demo Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl text-sm font-semibold text-[#1A2233] focus:ring-2 focus:ring-[#264092] outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#264092] hover:bg-[#1A2F6E] text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <LogIn className="w-4 h-4" />
              <span>Login to Dashboard</span>
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EBF7ED] text-[#0D6B3C] rounded-full text-[10px] font-bold border border-[#138808]/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              Synthetic Demo Environment
            </span>
          </div>
        </div>

        {/* Right side: Security Card */}
        <div className="hidden md:block">
          <SecurityPrivacyCard />
        </div>
      </div>
    </div>
  );
}
