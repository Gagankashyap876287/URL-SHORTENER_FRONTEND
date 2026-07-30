import React, { useEffect, useRef, useState } from 'react';
import { api } from '../services/api';

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/$/, '');
const SEARCH_DEBOUNCE_MS = 500;

export default function UrlTable({ urls, pagination, currentPage, onPageChange, onSelectAnalytics, onEdit, onDelete, activeAnalyticsId }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const searchTimerRef = useRef(null);
  const activeRequestRef = useRef(0);

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const displayedUrls = normalizedSearchTerm ? searchResults : urls;

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
    };
  }, []);

  const handleSearchChange = (event) => {
    const nextValue = event.target.value;
    setSearchTerm(nextValue);

    const trimmedValue = nextValue.trim();
    if (!trimmedValue) {
      setSearchResults([]);
      setSearchError('');
      setIsSearching(false);
      return;
    }

    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }

    searchTimerRef.current = setTimeout(async () => {
      const requestId = ++activeRequestRef.current;
      try {
        setIsSearching(true);
        setSearchError('');
        const result = await api.lookupUrlByShortCode(trimmedValue);
        if (requestId === activeRequestRef.current) {
          const normalizedResult = Array.isArray(result)
            ? result
            : result ? [result] : [];
          setSearchResults(normalizedResult);
        }
      } catch (error) {
        if (requestId === activeRequestRef.current) {
          console.error('Lookup error:', error);
          setSearchResults([]);
          setSearchError(error?.message || 'Unable to find URL');
        }
      } finally {
        if (requestId === activeRequestRef.current) {
          setIsSearching(false);
        }
      }
    }, SEARCH_DEBOUNCE_MS);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="p-5 border-b border-slate-100 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h2 className="text-lg font-bold text-slate-800">All Shortened URLs</h2>
        <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 w-full md:w-80">
          <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by short code"
            className="w-full bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
          />
        </label>
      </div>

      {searchError && (
        <div className="px-5 py-3 text-sm text-rose-600 bg-rose-50 border-b border-rose-100">
          {searchError}
        </div>
      )}

      {normalizedSearchTerm && !isSearching && displayedUrls.length === 0 ? (
        <div className="p-6 text-center text-sm text-slate-500">
          No shortened URL found for “{searchTerm}”.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3 px-4">Original URL</th>
                <th className="py-3 px-4">Short URL</th>
                <th className="py-3 px-4 text-center">Clicks</th>
                <th className="py-3 px-4">Created At</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {displayedUrls.map((item) => {
                const displayId = item.id || item._id;
                return (
                  <tr key={displayId} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-4 max-w-[200px] truncate text-slate-500 font-normal">
                      {item.originalUrl}
                    </td>
                    <td className="py-3.5 px-4 text-purple-600 font-medium">
                      <a href={item.shortUrl || `${apiBaseUrl}/${item.alias || item.shortCode}`} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-1">
                        {item.shortUrl || `${apiBaseUrl}/${item.alias || item.shortCode}`}
                        <svg className="w-3.5 h-3.5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-slate-700">
                      {item.clicks}
                    </td>
                    <td className="py-3.5 px-4 text-slate-400 text-xs">
                      {item.createdAt ? new Date(item.createdAt).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recent'}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex gap-1.5">
                        <button 
                          onClick={() => onEdit(item)}
                          title="Edit URL"
                          aria-label="Edit URL"
                          className="p-1.5 border border-slate-200 text-slate-500 hover:text-purple-600 hover:bg-purple-50 rounded-md transition-colors cursor-pointer"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => onDelete(item)}
                          title="Delete URL"
                          aria-label="Delete URL"
                          className="p-1.5 border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => onSelectAnalytics(item)}
                          title="View analytics"
                          aria-label="View analytics"
                          className={`p-1.5 border rounded-md transition-colors cursor-pointer ${
                            activeAnalyticsId === displayId 
                              ? 'bg-purple-600 text-white border-purple-600' 
                              : 'border-slate-200 text-slate-500 hover:text-purple-600 hover:bg-purple-50'
                          }`}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {!normalizedSearchTerm && pagination && pagination.totalPages > 1 && (
        <div className="border-t border-slate-100 p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-500">
            Page {currentPage} of {pagination.totalPages}
            {pagination.totalItems != null ? ` • ${pagination.totalItems} total` : ''}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-50"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= pagination.totalPages}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}