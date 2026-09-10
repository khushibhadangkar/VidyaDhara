/**
 * Terminology, Formula & Formatting Preservation Engine
 * Protects official statistical terminology, LaTeX formulas, numbers, code, and symbols
 * from being altered or corrupted during machine translation.
 */

// List of official statistical and institutional terms that must be preserved exactly
export const PRESERVED_TERMS = [
  'VidyaDhara',
  'विद्याधारा',
  'MoSPI',
  'NSSO',
  'FOD',
  'SSS',
  'ISS',
  'NSSTA',
  'TPAC',
  'iGOT',
  'Karmayogi',
  'CPI',
  'IIP',
  'NAS',
  'PLFS',
  'ASI',
  'DEFF',
  'FSU',
  'PSU',
  'SRS',
  'DES',
  'UN-NQAF',
  'NDSAP',
  'GIGW',
  'GIGW 3.0',
  'WCAG',
  'WCAG 2.1',
  'DPDP',
  'DPDP Act',
  'AES-256',
  'TLS 1.3',
  'NIC',
  'Cert-In',
  'Python',
  'Stata',
  'SPSS',
  'SAS',
  'GIS',
  'SQL',
  'API',
  'PDF',
  'DOCX',
  'PPTX',
  'CSV',
  'Excel'
];

export interface ShieldResult {
  shieldedText: string;
  tokens: Map<string, string>;
}

/**
 * Replaces formulas, acronyms, code, and formatting with immutable placeholder tokens.
 */
export function shieldContent(text: string): ShieldResult {
  if (!text || typeof text !== 'string') {
    return { shieldedText: text, tokens: new Map() };
  }

  const tokens = new Map<string, string>();
  let counter = 0;

  const createToken = (original: string): string => {
    const token = `__VT_TOKEN_${counter++}__`;
    tokens.set(token, original);
    return token;
  };

  let processed = text;

  // 1. Shield LaTeX formulas: $$ ... $$ or $ ... $ or \text{...}
  processed = processed.replace(/\$\$[\s\S]*?\$\$/g, (match) => createToken(match));
  processed = processed.replace(/\$[^\$]+?\$/g, (match) => createToken(match));
  processed = processed.replace(/\\text\{[^\}]+\}/g, (match) => createToken(match));

  // 2. Shield Code blocks and inline code
  processed = processed.replace(/```[\s\S]*?```/g, (match) => createToken(match));
  processed = processed.replace(/`[^`]+`/g, (match) => createToken(match));

  // 3. Shield Markdown links: [text](url) -> preserve URL
  processed = processed.replace(/\((https?:\/\/[^\s\)]+)\)/g, (match, url) => `(${createToken(url)})`);

  // 4. Shield email addresses and phone numbers
  processed = processed.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, (match) => createToken(match));
  processed = processed.replace(/1800-\d{3}-\d{3,4}/g, (match) => createToken(match));

  // 5. Shield dynamic variable placeholders: {name}, {count}, etc.
  processed = processed.replace(/\{[a-zA-Z0-9_]+\}/g, (match) => createToken(match));

  // 6. Shield official acronyms and statistical terms as whole words
  for (const term of PRESERVED_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'g');
    processed = processed.replace(regex, (match) => createToken(match));
  }

  return { shieldedText: processed, tokens };
}

/**
 * Restores original formulas, acronyms, and formatting tokens into translated text.
 */
export function unshieldContent(translatedText: string, tokens: Map<string, string>): string {
  if (!translatedText || typeof translatedText !== 'string' || tokens.size === 0) {
    return translatedText;
  }

  let result = translatedText;

  // Replace each token back with its exact original value
  tokens.forEach((original, token) => {
    // Handle cases where translation engine might alter spacing around tokens
    const flexibleRegex = new RegExp(token.replace(/_/g, '[_\\s]*'), 'gi');
    result = result.replace(flexibleRegex, original);
    // Also try direct exact replace
    result = result.split(token).join(original);
  });

  return result;
}
