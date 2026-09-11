/**
 * Web Crypto API utilities for client-side AES-256-GCM encryption.
 * This ensures that confidential officer data is encrypted before
 * leaving the browser, and the backend only ever sees ciphertext.
 */

// We derive a key from a user-specific secret (e.g., a pin or password)
// For this vertical slice, we'll use a static mock key phrase that the user
// would normally enter, to avoid overcomplicating the demo UI with key management.
const DEMO_SECRET_PHRASE = "vidyadhara-officer-confidential-key-2024!";

/**
 * Derives an AES-GCM CryptoKey from a string passphrase.
 */
async function deriveKey(passphrase: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveBits', 'deriveKey']
  );

  // Use PBKDF2 to derive a 256-bit AES key.
  // In a real app, salt should be random and stored per-user, but for this
  // demo vertical slice, a static salt is sufficient to demonstrate the flow.
  const salt = enc.encode("vidyadhara-static-salt-for-demo");

  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypts a plaintext string using AES-256-GCM.
 * Generates a fresh random IV for every encryption.
 * Returns a base64 encoded string containing the IV and ciphertext.
 */
export async function encryptData(plaintext: string): Promise<{ ciphertextBase64: string; ivBase64: string }> {
  if (typeof window === 'undefined') {
    throw new Error('Encryption must run in the browser');
  }

  const key = await deriveKey(DEMO_SECRET_PHRASE);
  const iv = window.crypto.getRandomValues(new Uint8Array(12)); // 96-bit IV for GCM
  
  const enc = new TextEncoder();
  const encryptedBuffer = await window.crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: iv
    },
    key,
    enc.encode(plaintext)
  );

  // Convert ArrayBuffer to Base64
  const ciphertextBytes = new Uint8Array(encryptedBuffer);
  const ciphertextBase64 = btoa(String.fromCharCode(...ciphertextBytes));
  const ivBase64 = btoa(String.fromCharCode(...iv));

  return { ciphertextBase64, ivBase64 };
}

/**
 * Decrypts AES-256-GCM ciphertext using the provided IV.
 */
export async function decryptData(ciphertextBase64: string, ivBase64: string): Promise<string> {
  if (typeof window === 'undefined') {
    throw new Error('Decryption must run in the browser');
  }

  const key = await deriveKey(DEMO_SECRET_PHRASE);
  
  // Convert Base64 back to Uint8Array
  const ivStr = atob(ivBase64);
  const iv = new Uint8Array(ivStr.length);
  for (let i = 0; i < ivStr.length; i++) {
    iv[i] = ivStr.charCodeAt(i);
  }

  const cipherStr = atob(ciphertextBase64);
  const ciphertext = new Uint8Array(cipherStr.length);
  for (let i = 0; i < cipherStr.length; i++) {
    ciphertext[i] = cipherStr.charCodeAt(i);
  }

  try {
    const decryptedBuffer = await window.crypto.subtle.decrypt(
      {
        name: 'AES-GCM',
        iv: iv
      },
      key,
      ciphertext
    );

    const dec = new TextDecoder();
    return dec.decode(decryptedBuffer);
  } catch (err) {
    console.error('Decryption failed', err);
    throw new Error('Failed to decrypt confidential data (invalid key or tampered data)');
  }
}
