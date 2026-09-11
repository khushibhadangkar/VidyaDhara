'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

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
  setActiveUser: (user: User | null) => Promise<void>;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [activeUser, setActiveUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const storedUser = localStorage.getItem('vidyadhara_active_user');
      if (storedUser) {
        try {
          const userObj = JSON.parse(storedUser);
          setActiveUserState(userObj);
          
          // Re-establish Supabase session if needed
          if (supabase) {
            const { data } = await supabase.auth.getSession();
            if (!data.session) {
              await supabase.auth.signInWithPassword({
                email: userObj.email,
                password: 'Password123!',
              });
            }
          }
        } catch (e) {
          console.error('Failed to parse stored user or login', e);
        }
      }
      setIsLoading(false);
    };
    init();
  }, []);

  const setActiveUser = async (user: User | null) => {
    setActiveUserState(user);
    if (user) {
      localStorage.setItem('vidyadhara_active_user', JSON.stringify(user));
      // Demo auto-login to Supabase to fetch the JWT
      if (supabase) {
        try {
          await supabase.auth.signInWithPassword({
            email: user.email,
            password: 'Password123!',
          });
        } catch (e) {
          console.error('Supabase login failed during demo user switch', e);
        }
      }
    } else {
      localStorage.removeItem('vidyadhara_active_user');
      if (supabase) {
        await supabase.auth.signOut();
      }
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
