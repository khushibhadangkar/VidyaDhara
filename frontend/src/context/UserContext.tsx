'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  employee_id: string;
  name: string;
  full_name: string;
  email: string;
  designation: string;
  title: string;
  cadre: string;
  department: string;
  division: string;
  ministry: string;
  avatar_url?: string;
  overall_proficiency?: number;
}

interface UserContextType {
  activeUser: User | null;
  setActiveUser: (user: User | null) => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [activeUser, setActiveUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('vidyadhara_active_user');
    if (storedUser) {
      try {
        setActiveUserState(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user', e);
      }
    }
    setIsLoading(false);
  }, []);

  const setActiveUser = (user: User | null) => {
    setActiveUserState(user);
    if (user) {
      localStorage.setItem('vidyadhara_active_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('vidyadhara_active_user');
    }
  };

  return (
    <UserContext.Provider value={{ activeUser, setActiveUser, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
