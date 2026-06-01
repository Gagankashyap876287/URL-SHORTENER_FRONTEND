import React from 'react';

export default function UrlTable({ urls, onSelectAnalytics, onEdit, onDelete, activeAnalyticsId }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="p-5 border-b border-slate-100">
        <h2 className="text-lg font-bold text-slate-800">All Shortened URLs</h2>
      </div>
      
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
            {urls.map((item) => {
              const displayId = item.id || item._id;
              return (
                <tr key={displayId} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3.5 px-4 max-w-[200px] truncate text-slate-500 font-normal">
                    {item.originalUrl}
                  </td>
                  <td className="py-3.5 px-4 text-purple-600 font-medium">
                    <a href={item.shortUrl || `http://localhost:5000/${item.alias || item.shortCode}`} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center gap-1">
                      {item.shortUrl || `http://localhost:5000/${item.alias || item.shortCode}`}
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
    </div>
  );
}