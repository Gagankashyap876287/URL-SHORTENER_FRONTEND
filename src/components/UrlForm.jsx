import React, { useState } from 'react';

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');

export default function UrlForm({ onUrlCreated, errorMessage, clearError }) {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customAlias, setCustomAlias] = useState('');
  const [localError, setLocalError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    clearError?.();
    setLocalError('');
    const raw = (originalUrl || '').trim();
    if (!raw) {
      setOriginalUrl('');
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
      console.error('Invalid URL provided:', raw);
      setLocalError('Please enter a valid URL (e.g., example.com or https://example.com)');
      return;
    }

    if (customAlias && !/^[a-zA-Z0-9_-]+$/.test(customAlias.trim())) {
      setLocalError('Alias can contain only letters, numbers, hyphens, and underscores');
      return;
    }


    onUrlCreated(normalized, customAlias ? customAlias.trim() : '');
    setOriginalUrl('');
    setCustomAlias('');
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
      <h2 className="text-xl font-bold text-slate-800 mb-1">Shorten a long URL</h2>
      <p className="text-sm text-slate-500 mb-6">Enter a long URL and create a short, easy to share link.</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Original URL</label>
          <div className="relative rounded-lg shadow-xs">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
              </svg>
            </div>
            <input
              type="text"
              required
              className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
              placeholder="https://www.example.com/very-long-url"
              value={originalUrl}
              onChange={(e) => {
                setOriginalUrl(e.target.value);
                setLocalError('');
              }}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Custom Alias (optional)</label>
          <div className="flex rounded-lg shadow-xs overflow-hidden border border-slate-200 focus-within:ring-2 focus-within:ring-purple-500/20 focus-within:border-purple-500">
            <div className="pl-3 flex items-center pointer-events-none text-slate-400 bg-white">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
              </svg>
            </div>
            <input
              type="text"
              className="block w-full pl-3 pr-3 py-2.5 text-sm bg-white placeholder-slate-400 focus:outline-none"
              placeholder="my-custom-alias"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.target.value)}
            />
            <div className="bg-slate-50 text-slate-500 border-l border-slate-200 text-sm flex items-center px-4 select-none whitespace-nowrap">
              {apiBaseUrl.replace(/https?:\/\//, '').replace(/\/$/, '')}/
            </div>
          </div>
        </div>

        {(errorMessage || localError) && (
          <div className="rounded-lg bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 text-sm">
            {errorMessage || localError}
          </div>
        )}
        <button
          type="submit"
          disabled={!originalUrl.trim()}
          className={`w-full flex items-center justify-center gap-2 font-medium py-2.5 px-4 rounded-lg transition-colors cursor-pointer shadow-sm text-sm ${
            originalUrl.trim()
              ? 'bg-purple-600 hover:bg-purple-700 text-white cursor-pointer'
              : 'bg-slate-300 text-slate-500 cursor-not-allowed'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
          </svg>
          Shorten URL
        </button>
      </form>
    </div>
  );
}