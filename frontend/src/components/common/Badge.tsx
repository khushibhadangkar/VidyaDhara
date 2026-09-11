'use client';

import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'navy' | 'saffron' | 'green' | 'gray' | 'gold';
  size?: 'sm' | 'md';
  className?: string;
}

export default function Badge({
  children,
  variant = 'navy',
  size = 'sm',
  className = '',
}: BadgeProps) {
  const variantStyles = {
    navy: 'bg-[#EEF2FB] text-[#264092] border-[#264092]/20',
    saffron: 'bg-[#FFF4EC] text-[#F37023] border-[#F37023]/25',
    green: 'bg-[#EBF7ED] text-[#0D6B3C] border-[#138808]/25',
    gray: 'bg-[#F1F5F9] text-[#475569] border-[#CBD5E1]',
    gold: 'bg-[#FEFCE8] text-[#854D0E] border-[#CA8A04]/30',
  };

  const sizeStyles = {
    sm: 'text-[9px] px-2 py-0.5 font-bold uppercase tracking-wider',
    md: 'text-[10px] px-2.5 py-1 font-bold uppercase tracking-wider',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border shadow-xs ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}
