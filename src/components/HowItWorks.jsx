import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      step: "1. Paste URL",
      description: "Paste the full URL you want to shorten, and optionally enter a short, memorable alias (e.g., 'summer-sale').",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
        </svg>
      )
    },
    {
      step: "2. Get Short Link",
      description: "Instantly receive a clean, shareable short link ready to be distributed.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      step: "3. Track Clicks",
      description: "Monitor your link's performance in real-time directly from the above analytics dashboard.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    }
  ];

  return (
    <div className="border-t border-slate-200 bg-slate-50/50 px-8 py-10 rounded-b-2xl">
      <h3 className="text-xs font-bold text-purple-700 tracking-wider uppercase mb-6">How it works</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {steps.map((item, idx) => (
          <div key={idx} className="flex gap-6 items-start">
            <div className="bg-white border border-slate-200 text-purple-600 p-3 rounded-2xl shadow-2xs shrink-0">
              {item.icon}
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-800">{item.step}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}