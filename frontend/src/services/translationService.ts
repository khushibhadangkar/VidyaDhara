/**
 * Client Translation Service
 * Communicates with the secure Next.js /api/translate route handler.
 * Provides client-side caching (Memory + LocalStorage), batch translation,
 * and robust fallback to English on any network or provider errors.
 */

// Memory Cache
const MEMORY_CACHE = new Map<string, string>();
const STORAGE_CACHE_PREFIX = 'vidyadhara_tr_v1_';

function getStorageCacheKey(source: string, target: string, text: string): string {
  // Simple deterministic hash for long strings
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return `${STORAGE_CACHE_PREFIX}${source}_${target}_${hash}`;
}

function getFromClientCache(source: string, target: string, text: string): string | null {
  const memKey = `${source}::${target}::${text.trim()}`;
  if (MEMORY_CACHE.has(memKey)) {
    return MEMORY_CACHE.get(memKey)!;
  }

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const storageKey = getStorageCacheKey(source, target, text);
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        MEMORY_CACHE.set(memKey, stored);
        return stored;
      }
    } catch {
      // Storage access fallback
    }
  }

  return null;
}

function setToClientCache(source: string, target: string, text: string, translated: string) {
  const memKey = `${source}::${target}::${text.trim()}`;
  MEMORY_CACHE.set(memKey, translated);

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const storageKey = getStorageCacheKey(source, target, text);
      localStorage.setItem(storageKey, translated);
    } catch {
      // Storage quota or privacy fallback
    }
  }
}

export interface TranslationResponse {
  translatedText: string | string[];
  source: string;
  target: string;
  cached?: boolean;
  isFallback?: boolean;
  error?: string;
}

/**
 * Translates a single text string from source to target language.
 */
export async function translateSingleText(
  text: string,
  targetLang: string,
  sourceLang: string = 'en'
): Promise<{ text: string; isFallback: boolean; error?: string }> {
  if (!text || !text.trim() || targetLang === sourceLang) {
    return { text, isFallback: false };
  }

  // Check client cache first
  const cached = getFromClientCache(sourceLang, targetLang, text);
  if (cached) {
    return { text: cached, isFallback: false };
  }

  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text'
      })
    });

    if (!res.ok) {
      return { text, isFallback: true, error: `HTTP ${res.status}` };
    }

    const data: TranslationResponse = await res.json();
    const resultText = typeof data.translatedText === 'string' ? data.translatedText : text;

    if (!data.isFallback && resultText) {
      setToClientCache(sourceLang, targetLang, text, resultText);
    }

    return {
      text: resultText || text,
      isFallback: !!data.isFallback,
      error: data.error
    };
  } catch (err: any) {
    return {
      text,
      isFallback: true,
      error: err?.message || 'Network error'
    };
  }
}

/**
 * Translates an array of text strings efficiently in a single batch request.
 */
export async function translateBatchTexts(
  texts: string[],
  targetLang: string,
  sourceLang: string = 'en'
): Promise<{ texts: string[]; isFallback: boolean; error?: string }> {
  if (!texts || texts.length === 0 || targetLang === sourceLang) {
    return { texts, isFallback: false };
  }

  const results: string[] = new Array(texts.length);
  const uncachedIndices: number[] = [];
  const uncachedTexts: string[] = [];

  for (let i = 0; i < texts.length; i++) {
    const item = texts[i];
    const cached = getFromClientCache(sourceLang, targetLang, item);
    if (cached) {
      results[i] = cached;
    } else {
      uncachedIndices.push(i);
      uncachedTexts.push(item);
    }
  }

  if (uncachedIndices.length === 0) {
    return { texts: results, isFallback: false };
  }

  try {
    const res = await fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        q: uncachedTexts,
        source: sourceLang,
        target: targetLang,
        format: 'text'
      })
    });

    if (!res.ok) {
      // Fill missing with originals
      for (let j = 0; j < uncachedIndices.length; j++) {
        results[uncachedIndices[j]] = uncachedTexts[j];
      }
      return { texts: results, isFallback: true, error: `HTTP ${res.status}` };
    }

    const data: TranslationResponse = await res.json();
    const translatedList = Array.isArray(data.translatedText) ? data.translatedText : [data.translatedText];

    for (let j = 0; j < uncachedIndices.length; j++) {
      const origIdx = uncachedIndices[j];
      const translated = translatedList[j] || uncachedTexts[j];
      results[origIdx] = translated;

      if (!data.isFallback && translated) {
        setToClientCache(sourceLang, targetLang, uncachedTexts[j], translated);
      }
    }

    return {
      texts: results,
      isFallback: !!data.isFallback,
      error: data.error
    };
  } catch (err: any) {
    for (let j = 0; j < uncachedIndices.length; j++) {
      results[uncachedIndices[j]] = uncachedTexts[j];
    }
    return {
      texts: results,
      isFallback: true,
      error: err?.message || 'Network error'
    };
  }
}

/**
 * Translates an entire dictionary object (key-value strings) in a single call.
 */
export async function translateDictionary<T extends Record<string, string>>(
  baseDict: T,
  targetLang: string,
  sourceLang: string = 'en'
): Promise<{ dict: T; isFallback: boolean }> {
  if (targetLang === sourceLang) {
    return { dict: baseDict, isFallback: false };
  }

  const keys = Object.keys(baseDict) as (keyof T)[];
  const values = keys.map((k) => baseDict[k]);

  const { texts: translatedValues, isFallback } = await translateBatchTexts(values, targetLang, sourceLang);

  const translatedDict = { ...baseDict };
  keys.forEach((key, idx) => {
    translatedDict[key] = (translatedValues[idx] || baseDict[key]) as any;
  });

  return { dict: translatedDict, isFallback };
}
