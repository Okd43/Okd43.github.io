import React, { useState, useCallback } from 'react';
import { PhoneUI } from './PhoneUI';
import { GlitchTitle } from './GlitchTitle';
import { Footer } from './Footer';

export const PosterLayout: React.FC = () => {
  const [isSequenceComplete, setIsSequenceComplete] = useState(false);

  const handleSequenceComplete = useCallback(() => {
    setIsSequenceComplete(true);
  }, []);

  return (
    <div className="relative w-full max-w-3xl h-[850px] md:h-[900px] bg-white shadow-2xl overflow-hidden flex flex-col border border-slate-200 select-none group">
      
      {/* Subtle Academic Background Pattern */}
      <div className="absolute inset-0 paper-texture opacity-60 z-0 pointer-events-none"></div>
      
      {/* Clean Gradient Wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100 z-0 opacity-90"></div>
      
      {/* Dignified Decorative Elements - Japanese Traditional Geometry Style */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 z-0"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50/60 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 z-0"></div>

      {/* Vertical Decorative Line */}
      <div className="absolute top-8 left-8 bottom-8 w-px bg-slate-200 z-0 hidden md:block"></div>
      <div className="absolute top-8 right-8 bottom-8 w-px bg-slate-200 z-0 hidden md:block"></div>

      {/* Content Area (Phone + Overlay) */}
      <div className="relative flex-1 flex items-center justify-center p-8 z-10">
        
        {/* The Phone Device - Wrapper for dimming effect */}
        <div className="relative transform transition-transform duration-1000 hover:translate-y-[-5px]">
          <PhoneUI onSequenceComplete={handleSequenceComplete} />
          
          {/* Dimming Overlay - Appears when sequence completes to pop the title */}
          <div 
            className={`absolute inset-0 bg-slate-300/40 backdrop-blur-[2px] rounded-[3rem] z-40 transition-opacity duration-1000 pointer-events-none ${
              isSequenceComplete ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        {/* The Title Overlay - Controlled visibility */}
        <GlitchTitle isVisible={isSequenceComplete} />

      </div>

      {/* Footer Information */}
      <Footer />
    </div>
  );
};