import React from 'react';

export default function AnalyticsPanel({ activeUrl, onBackToAll }) {
  if (!activeUrl) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6 text-center shadow-xs">
        <p className="text-slate-400 text-sm">Select a URL from the list to view its real-time analytics breakout.</p>
      </div>
    );
  }

  const breakdownArray = Array.isArray(activeUrl.analytics) ? activeUrl.analytics : [];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-1">
            Analytics: <span className="text-purple-600 font-semibold">{activeUrl.alias || activeUrl.shortCode || 'Link'}</span>
          </h2>
          <button 
            onClick={onBackToAll}
            className="inline-flex items-center gap-1 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium py-1 px-2.5 rounded-md transition-colors cursor-pointer shadow-2xs"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to all
          </button>
        </div>

        {/* Total Clicks Box */}
        <div className="bg-purple-50/50 border border-purple-100 rounded-xl p-4 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-purple-950 uppercase tracking-wider">Total Clicks</span>
            <div className="text-3xl font-extrabold text-purple-700">{activeUrl.clicks ?? 0}</div>
          </div>
          <div className="bg-purple-100 text-purple-600 p-2 rounded-lg">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>

        {/* Breakdown Table */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-700 tracking-wide uppercase">Clicks broken down by day</h3>
          <div className="border border-slate-100 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 font-semibold text-slate-500">
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Clicks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
                {breakdownArray.length > 0 ? (
                  breakdownArray.map((entry, index) => (
                    <tr key={index} className="hover:bg-slate-50/30">
                      <td className="py-2.5 px-3 text-slate-500 font-normal">
                        {(() => {
                          const timestamp = entry.date || entry.clickedAt || entry.createdAt;
                          return timestamp
                            ? new Date(timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                            : `Day ${index + 1}`;
                        })()}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-800">{entry.clicks ?? entry.count ?? entry.value ?? 0}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2" className="py-3 px-3 text-center text-slate-400 font-normal">No activity recorded yet</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Info Notice Box */}
      <div className="bg-purple-50/50 border border-purple-100 rounded-xl p-4 flex items-start gap-3">
        <div className="text-purple-600 mt-0.5">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-purple-950 uppercase tracking-wide">About Analytics</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Click analytics are updated in real-time whenever someone visits your shortened URL.
          </p>
        </div>
      </div>
    </div>
  );
}