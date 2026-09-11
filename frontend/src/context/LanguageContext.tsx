'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  Language, 
  TRANSLATIONS, 
  Translations, 
  LanguageOption, 
  SUPPORTED_LANGUAGES 
} from '@/data/translations';
import { 
  translateDictionary, 
  translateSingleText, 
  translateBatchTexts 
} from '@/services/translationService';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isLoading: boolean;
  error: string | null;
  isFallback: boolean;
  supportedLanguages: LanguageOption[];
  translateText: (text: string, targetLanguage?: Language) => Promise<string>;
  translateBatch: (texts: string[], targetLanguage?: Language) => Promise<string[]>;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: TRANSLATIONS.en,
  isLoading: false,
  error: null,
  isFallback: false,
  supportedLanguages: SUPPORTED_LANGUAGES,
  translateText: async (text) => text,
  translateBatch: async (texts) => texts,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');
  const [translations, setTranslations] = useState<Translations>(TRANSLATIONS.en);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState<boolean>(false);

  // Load language dictionary (using static pre-built dict or dynamic LibreTranslate)
  const loadLanguage = useCallback(async (targetLang: Language) => {
    setError(null);

    // 1. English is baseline
    if (targetLang === 'en') {
      setTranslations(TRANSLATIONS.en);
      setIsFallback(false);
      setIsLoading(false);
      return;
    }

    // 2. Pre-configured static dictionaries (Hindi, Marathi)
    if (targetLang === 'hi' && TRANSLATIONS.hi) {
      setTranslations(TRANSLATIONS.hi);
      setIsFallback(false);
      setIsLoading(false);
      return;
    }

    if (targetLang === 'mr' && TRANSLATIONS.mr) {
      setTranslations(TRANSLATIONS.mr);
      setIsFallback(false);
      setIsLoading(false);
      return;
    }

    // 3. Dynamic LibreTranslate for other Scheduled & International languages
    setIsLoading(true);
    try {
      const { dict, isFallback: fallbackOccurred } = await translateDictionary(
        TRANSLATIONS.en,
        targetLang,
        'en'
      );

      setTranslations(dict);
      setIsFallback(fallbackOccurred);
      if (fallbackOccurred) {
        setError('Translation server unavailable. Showing default language.');
      }
    } catch (err: any) {
      setTranslations(TRANSLATIONS.en);
      setIsFallback(true);
      setError(err?.message || 'Translation failed. Falling back to English.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initialize saved language from localStorage
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('vidyadhara_lang');
      if (savedLang) {
        setLanguageState(savedLang);
        loadLanguage(savedLang);
      }
    } catch {
      // Storage access fallback
    }
  }, [loadLanguage]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('vidyadhara_lang', lang);
    } catch {
      // Storage access fallback
    }
    loadLanguage(lang);
  }, [loadLanguage]);

  // Reusable single text translator
  const translateText = useCallback(
    async (text: string, targetLanguage?: Language): Promise<string> => {
      const target = targetLanguage || language;
      if (target === 'en' || !text) return text;

      const res = await translateSingleText(text, target, 'en');
      return res.text;
    },
    [language]
  );

  // Reusable batch text translator
  const translateBatch = useCallback(
    async (texts: string[], targetLanguage?: Language): Promise<string[]> => {
      const target = targetLanguage || language;
      if (target === 'en' || !texts || texts.length === 0) return texts;

      const res = await translateBatchTexts(texts, target, 'en');
      return res.texts;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: translations,
        isLoading,
        error,
        isFallback,
        supportedLanguages: SUPPORTED_LANGUAGES,
        translateText,
        translateBatch,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
