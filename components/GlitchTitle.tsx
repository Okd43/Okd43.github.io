import React from 'react';

interface GlitchTitleProps {
  isVisible: boolean;
}

export const GlitchTitle: React.FC<GlitchTitleProps> = ({ isVisible }) => {
  return (
    <div 
      className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40 w-full text-center pointer-events-none transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-[-50%]' : 'opacity-0 translate-y-[-40%]'
      }`}
    >
      <div className="relative flex flex-col items-center justify-center">
        
        {/* Vertical Text for "Question" (Toi) style decoration */}
        <div className={`absolute -left-4 md:-left-12 top-0 bottom-0 w-px bg-slate-300 hidden md:block transition-all duration-1000 delay-500 ${isVisible ? 'h-full opacity-100' : 'h-0 opacity-0'}`}></div>

        <h1 className="font-serif-jp font-black text-2xl md:text-5xl lg:text-6xl text-slate-900 tracking-widest leading-tight drop-shadow-sm px-4">
          甲及び乙の罪責について<br className="md:hidden" />論じなさい
        </h1>
        
        <div className={`w-24 h-1 bg-red-600 mt-6 mb-4 transition-all duration-700 delay-300 ${isVisible ? 'w-24 opacity-100' : 'w-0 opacity-0'}`}></div>

        <p className="text-xs md:text-sm font-sans-jp tracking-[0.15em] text-slate-500 font-medium">
          Dive into the legal debate.
        </p>

        {/* Subtext - Moved to center flow */}
        <div className="mt-8">
          <p className="text-slate-600 text-xs md:text-sm font-serif-jp bg-white/90 border border-slate-200 shadow-sm inline-block px-4 py-2 rounded-sm">
             SNSのメッセージから始まる、法の問い。
          </p>
        </div>
      </div>
    </div>
  );
};