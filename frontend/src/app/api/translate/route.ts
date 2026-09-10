import { NextRequest, NextResponse } from 'next/server';
import { shieldContent, unshieldContent } from '@/lib/translationPreserver';

// In-memory Server Cache (LRU-style simple Map with size limit)
const SERVER_CACHE = new Map<string, string>();
const MAX_CACHE_SIZE = 5000;

function getCacheKey(source: string, target: string, text: string): string {
  return `${source}::${target}::${text.trim()}`;
}

function setCache(key: string, value: string) {
  if (SERVER_CACHE.size >= MAX_CACHE_SIZE) {
    const firstKey = SERVER_CACHE.keys().next().value;
    if (firstKey) SERVER_CACHE.delete(firstKey);
  }
  SERVER_CACHE.set(key, value);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { q, source = 'en', target = 'en', format = 'text' } = body;

    if (!q || (Array.isArray(q) && q.length === 0)) {
      return NextResponse.json({ error: 'Query text "q" is required' }, { status: 400 });
    }

    // If source and target are identical, return unchanged
    if (source === target) {
      return NextResponse.json({
        translatedText: q,
        source,
        target,
        cached: true,
        isFallback: false
      });
    }

    const endpoint = process.env.LIBRETRANSLATE_URL || 'https://libretranslate.com';
    const apiKey = process.env.LIBRETRANSLATE_API_KEY || '';

    // Handle Array of Texts (Batch)
    if (Array.isArray(q)) {
      const results: string[] = [];
      const uncachedIndices: number[] = [];
      const uncachedShielded: { text: string; tokens: Map<string, string> }[] = [];

      // Check cache first
      for (let i = 0; i < q.length; i++) {
        const item = String(q[i] || '');
        const cacheKey = getCacheKey(source, target, item);
        if (SERVER_CACHE.has(cacheKey)) {
          results[i] = SERVER_CACHE.get(cacheKey)!;
        } else {
          const shielded = shieldContent(item);
          uncachedIndices.push(i);
          uncachedShielded.push({ text: shielded.shieldedText, tokens: shielded.tokens });
        }
      }

      // If all items were cached, return immediately
      if (uncachedIndices.length === 0) {
        return NextResponse.json({
          translatedText: results,
          source,
          target,
          cached: true,
          isFallback: false
        });
      }

      // Fetch uncached translations from LibreTranslate
      try {
        const queryList = uncachedShielded.map((s) => s.text);
        const url = `${endpoint.replace(/\/+$/, '')}/translate`;

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(apiKey ? { 'X-API-Key': apiKey } : {})
          },
          body: JSON.stringify({
            q: queryList,
            source,
            target,
            format,
            ...(apiKey ? { api_key: apiKey } : {})
          }),
          signal: AbortSignal.timeout(8000) // 8 second timeout
        });

        if (!response.ok) {
          throw new Error(`LibreTranslate returned status ${response.status}`);
        }

        const data = await response.json();
        const translatedArray: string[] = Array.isArray(data.translatedText)
          ? data.translatedText
          : [data.translatedText];

        // Unshield and populate results
        for (let j = 0; j < uncachedIndices.length; j++) {
          const originalIdx = uncachedIndices[j];
          const rawTranslated = translatedArray[j] || q[originalIdx];
          const restored = unshieldContent(rawTranslated, uncachedShielded[j].tokens);
          results[originalIdx] = restored;

          // Cache result
          setCache(getCacheKey(source, target, String(q[originalIdx])), restored);
        }

        return NextResponse.json({
          translatedText: results,
          source,
          target,
          cached: false,
          isFallback: false
        });
      } catch (err: any) {
        // Fallback: fill uncached with originals and return with fallback flag
        for (let j = 0; j < uncachedIndices.length; j++) {
          const originalIdx = uncachedIndices[j];
          results[originalIdx] = String(q[originalIdx]);
        }

        return NextResponse.json({
          translatedText: results,
          source,
          target,
          error: err?.message || 'Translation service unavailable',
          isFallback: true
        });
      }
    }

    // Handle Single Text
    const textQuery = String(q);
    const cacheKey = getCacheKey(source, target, textQuery);

    if (SERVER_CACHE.has(cacheKey)) {
      return NextResponse.json({
        translatedText: SERVER_CACHE.get(cacheKey)!,
        source,
        target,
        cached: true,
        isFallback: false
      });
    }

    // Shield statistical formulas, acronyms, and formatting
    const { shieldedText, tokens } = shieldContent(textQuery);

    try {
      const url = `${endpoint.replace(/\/+$/, '')}/translate`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(apiKey ? { 'X-API-Key': apiKey } : {})
        },
        body: JSON.stringify({
          q: shieldedText,
          source,
          target,
          format,
          ...(apiKey ? { api_key: apiKey } : {})
        }),
        signal: AbortSignal.timeout(8000)
      });

      if (!response.ok) {
        throw new Error(`LibreTranslate returned status ${response.status}`);
      }

      const data = await response.json();
      const rawTranslated = typeof data.translatedText === 'string'
        ? data.translatedText
        : Array.isArray(data.translatedText)
        ? data.translatedText[0]
        : textQuery;

      const restored = unshieldContent(rawTranslated, tokens);
      setCache(cacheKey, restored);

      return NextResponse.json({
        translatedText: restored,
        source,
        target,
        cached: false,
        isFallback: false
      });
    } catch (err: any) {
      return NextResponse.json({
        translatedText: textQuery,
        source,
        target,
        error: err?.message || 'Translation service unavailable',
        isFallback: true
      });
    }
  } catch (globalErr: any) {
    return NextResponse.json(
      {
        translatedText: '',
        error: globalErr?.message || 'Invalid request format',
        isFallback: true
      },
      { status: 500 }
    );
  }
}
