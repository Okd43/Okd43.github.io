import React from 'react';

export const Footer: React.FC = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 p-6 md:p-8 z-50">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
        
        {/* Event Title */}
        <div className="flex flex-col">
          {/* University Name - Bright, Natural, Dignified */}
          <span className="text-xs md:text-sm text-blue-900 font-sans-jp tracking-wider mb-1 font-bold opacity-80">
            日本大学法学部
          </span>
          <h2 className="text-lg md:text-3xl font-serif-jp font-bold text-slate-900 tracking-wider whitespace-nowrap">
            法律討論会
          </h2>
          <span className="text-[10px] text-slate-400 tracking-widest uppercase mt-1 font-medium">Legal Debate 2025</span>
        </div>

        {/* Divider for Mobile */}
        <div className="w-12 h-px bg-slate-200 md:hidden mx-auto"></div>

        {/* Details */}
        <div className="flex flex-col md:flex-row md:space-x-12 space-y-4 md:space-y-0 text-sm md:text-base font-sans-jp text-slate-600">
          <div className="flex flex-col group text-left">
            <span className="text-slate-400 text-xs mb-0.5 font-medium">日時</span>
            <div className="border-l-2 border-red-500 pl-2 group-hover:bg-slate-50 transition-colors">
              <span className="font-bold text-slate-800 block whitespace-nowrap">令和7年12月13日（土）</span>
              <span className="text-xs text-slate-500 font-medium block mt-1 whitespace-nowrap">12:00開会 12:30討論開始</span>
            </div>
          </div>
          
          <div className="flex flex-col group text-left">
            <span className="text-slate-400 text-xs mb-0.5 font-medium">場所</span>
            <div className="border-l-2 border-blue-900 pl-2 group-hover:bg-slate-50 transition-colors">
              <span className="font-bold text-slate-800 block whitespace-nowrap text-xs md:text-sm">法学部10号館 1011講堂</span>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center md:items-start">
            <span className="bg-slate-100 border border-slate-200 px-4 py-1.5 text-[10px] md:text-xs text-slate-500 rounded-full font-medium whitespace-nowrap">
              入退場自由
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};