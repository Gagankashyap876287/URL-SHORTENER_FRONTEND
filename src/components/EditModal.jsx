import React, { useState, useEffect } from 'react';

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');

export default function EditModal({ item, onClose, onSave, errorMessage, clearError }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (item) {
      setOriginalUrl(item.originalUrl || '');
      setAlias(item.alias || item.shortCode || '');
    }
  }, [item]);

  if (!item) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError('');
    clearError?.();

    const raw = (originalUrl || '').trim();
    if (!raw) {
      setLocalError('Original URL is required');
      return;
    }

    let normalized = raw;
    if (!/^https?:\/\//i.test(normalized)) {
      normalized = 'https://' + normalized;
    }

    try {
      const urlObj = new URL(normalized);
      if (!urlObj.hostname.includes('.') && urlObj.hostname !== 'localhost') {
        throw new Error('Invalid hostname');
      }
    } catch (err) {
      setLocalError('Please enter a valid URL');
      return;
    }

    if (alias && !/^[a-zA-Z0-9_-]+$/.test(alias.trim())) {
      setLocalError('Alias can contain only letters, numbers, hyphens, and underscores');
      return;
    }

    const displayId = item.id || item._id;
    onSave(displayId, normalized, alias.trim());
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">Edit Shortened URL</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1 rounded-md">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {(errorMessage || localError) && (
            <div className="rounded-lg bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">
              {errorMessage || localError}
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Original URL</label>
            <input
              type="url"
              required
              aria-label="Original URL"
              className="w-full text-sm border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
              value={originalUrl}
              onChange={(e) => { setOriginalUrl(e.target.value); setLocalError(''); clearError?.(); }}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">Custom Alias</label>
            <div className="flex border border-slate-200 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-purple-500/20 focus-within:border-purple-500">
              <input
                type="text"
                aria-label="Custom Alias"
                className="w-full text-sm p-2.5 focus:outline-none"
                value={alias}
                onChange={(e) => { setAlias(e.target.value); setLocalError(''); clearError?.(); }}
              />
              <span className="bg-slate-50 border-l border-slate-200 text-xs text-slate-400 px-3 flex items-center select-none">
                {apiBaseUrl.replace(/https?:\/\//, '').replace(/\/$/, '')}/
              </span>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium py-2 px-4 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium py-2 px-4 rounded-lg cursor-pointer shadow-sm"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}