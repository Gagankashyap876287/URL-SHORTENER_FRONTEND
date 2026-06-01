import React, { useState } from 'react';

export default function SuccessCard({ url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5 space-y-3 shadow-xs">
      <div className="flex items-center gap-2 text-emerald-700 font-medium text-sm">
        <div className="bg-emerald-500 text-white rounded-full p-0.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        Your shortened URL is ready!
      </div>
      
      <div className="flex rounded-lg overflow-hidden border border-emerald-200 shadow-2xs bg-white">
        <div className="flex-1 px-4 py-2.5 text-sm font-semibold text-purple-700 bg-white truncate select-all">
          {url}
        </div>
        <button
          onClick={handleCopy}
          className="bg-white hover:bg-slate-50 text-slate-700 border-l border-emerald-200 text-xs font-semibold px-4 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}