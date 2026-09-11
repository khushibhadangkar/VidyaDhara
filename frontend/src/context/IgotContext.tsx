'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from './UserContext';
import { igotApi } from '../lib/api/igot';

interface IgotContextType {
  igotProfile: any;
  competencies: any;
  courses: any[];
  learningProgress: any;
  workAllocation: any;
  isLoading: boolean;
  error: string | null;
}

const IgotContext = createContext<IgotContextType | undefined>(undefined);

export function IgotProvider({ children }: { children: React.ReactNode }) {
  const { activeUser } = useUser();
  const [igotProfile, setIgotProfile] = useState<any>(null);
  const [competencies, setCompetencies] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [learningProgress, setLearningProgress] = useState<any>(null);
  const [workAllocation, setWorkAllocation] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchIgotData = async () => {
      if (!activeUser) {
        if (mounted) {
          setIgotProfile(null);
          setCompetencies(null);
          setCourses([]);
          setLearningProgress(null);
          setWorkAllocation(null);
          setError(null);
        }
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const [profile, comps, search, prog, workAlloc] = await Promise.all([
          igotApi.getProfile().catch(() => null),
          igotApi.getCompetencies().catch(() => null),
          igotApi.searchCourses("").catch(() => null),
          igotApi.getLearningProgress().catch(() => null),
          igotApi.getWorkAllocation().catch(() => null),
        ]);

        if (mounted) {
          if (profile?.response) setIgotProfile(profile.response);
          if (comps?.framework) setCompetencies(comps.framework);
          if (search?.response?.content) setCourses(search.response.content);
          if (prog) setLearningProgress(prog);
          if (workAlloc) setWorkAllocation(workAlloc);
        }
      } catch (err: any) {
        if (mounted) {
          console.error("iGOT Integration Error", err);
          setError(err.message || "Failed to load iGOT data");
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    fetchIgotData();
    return () => { mounted = false; };
  }, [activeUser]);

  return (
    <IgotContext.Provider value={{
      igotProfile,
      competencies,
      courses,
      learningProgress,
      workAllocation,
      isLoading,
      error
    }}>
      {children}
    </IgotContext.Provider>
  );
}

export function useIgot() {
  const context = useContext(IgotContext);
  if (context === undefined) {
    throw new Error('useIgot must be used within an IgotProvider');
  }
  return context;
}
