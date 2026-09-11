'use client';

import React, { useState, useEffect } from 'react';
import { Lock, Unlock, Plus, Save, Loader2, ShieldCheck, AlertCircle } from 'lucide-react';
import { encryptData, decryptData } from '@/lib/security/crypto';

interface Note {
  id: string;
  created_at: string;
  plaintext?: string;
  ciphertext_base64: string;
  iv_base64: string;
}

export default function ConfidentialNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/v1/security/confidential-notes', {
        headers: {
          'Authorization': 'Bearer test-token' // In real app, from Auth context
        }
      });
      if (!res.ok) throw new Error('Failed to fetch notes');
      const data = await res.json();
      
      // Decrypt them
      const decryptedNotes = await Promise.all(
        data.map(async (note: Note) => {
          try {
            const pt = await decryptData(note.ciphertext_base64, note.iv_base64);
            return { ...note, plaintext: pt };
          } catch (e) {
            return { ...note, plaintext: '[Decryption Failed - Tampered or Invalid Key]' };
          }
        })
      );
      
      setNotes(decryptedNotes);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveNote = async () => {
    if (!newNote.trim()) return;
    setIsSaving(true);
    setError(null);
    
    try {
      // 1. Encrypt on client-side
      const { ciphertextBase64, ivBase64 } = await encryptData(newNote.trim());
      
      // 2. Send ciphertext to backend
      const res = await fetch('/api/v1/security/confidential-notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer test-token'
        },
        body: JSON.stringify({
          ciphertext_base64: ciphertextBase64,
          iv_base64: ivBase64
        })
      });
      
      if (!res.ok) throw new Error('Failed to save note');
      
      const savedNote = await res.json();
      setNotes([...notes, { ...savedNote, plaintext: newNote.trim() }]);
      setNewNote('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#264092]/20 p-6 shadow-xs space-y-5">
      <div className="flex items-start justify-between pb-4 border-b border-[#F1F5F9]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#EEF2FB] text-[#264092] flex items-center justify-center shrink-0 border border-[#264092]/10">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold font-editorial text-[#111827] flex items-center gap-2">
              Confidential Notes
              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider border border-emerald-200 flex items-center gap-1">
                <Lock className="w-3 h-3" /> E2E Encrypted
              </span>
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Encrypted locally using Web Crypto API. The server only sees ciphertext.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-xs font-medium">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}

      {/* Add new note */}
      <div className="space-y-3">
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write a private reflection or confidential evidence note..."
          className="w-full p-4 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl focus:outline-none focus:border-[#264092] focus:ring-1 focus:ring-[#264092] transition-all resize-none h-24"
          disabled={isSaving}
        />
        <div className="flex justify-end">
          <button
            onClick={handleSaveNote}
            disabled={!newNote.trim() || isSaving}
            className="px-4 py-2 bg-[#264092] text-white text-xs font-semibold rounded-xl hover:bg-[#1A2F6E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-xs"
          >
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Encrypt & Save</span>
          </button>
        </div>
      </div>

      {/* List of notes */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-bold text-[#475569] uppercase tracking-wider">Saved Notes</h3>
        
        {isLoading ? (
          <div className="flex justify-center p-6">
            <Loader2 className="w-6 h-6 animate-spin text-[#94A3B8]" />
          </div>
        ) : notes.length === 0 ? (
          <div className="p-6 text-center border border-dashed border-[#E2E8F0] rounded-xl bg-[#F8FAFC]">
            <Lock className="w-8 h-8 text-[#CBD5E1] mx-auto mb-2" />
            <p className="text-xs font-medium text-[#64748B]">No encrypted notes found.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {notes.map(note => (
              <div key={note.id} className="p-4 bg-white border border-[#E2E8F0] rounded-xl space-y-3 hover:border-[#CBD5E1] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#64748B]">
                    <Unlock className="w-3 h-3 text-emerald-600" />
                    <span>Decrypted locally</span>
                  </div>
                  <span className="text-[10px] text-[#94A3B8] font-mono">
                    {new Date(note.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-[#1A2233] leading-relaxed whitespace-pre-wrap">
                  {note.plaintext}
                </p>
                <div className="pt-2 border-t border-[#F1F5F9]">
                  <p className="text-[9px] text-[#94A3B8] font-mono truncate" title={note.ciphertext_base64}>
                    Ciphertext: {note.ciphertext_base64.substring(0, 40)}...
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
