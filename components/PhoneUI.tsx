import React, { useState, useEffect, useRef } from 'react';
import { Battery, Wifi, Signal } from 'lucide-react';

const TypingIndicator = () => (
  <div className="flex space-x-1 bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none w-16 items-center justify-center shadow-sm animate-pulse">
    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
  </div>
);

// Function to generate a "Pop" sound using Web Audio API
const playNotificationSound = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    // "Pop" sound design: Short sine wave dropping in pitch
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime); // Start high
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15); // Drop fast
    
    // Volume envelope
    gain.gain.setValueAtTime(0.15, ctx.currentTime); // Moderate volume
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15); // Fade out

    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    // Autoplay policy might block audio if no interaction yet, ignore error
    console.debug("Audio play blocked", e);
  }
};

interface PhoneUIProps {
  onSequenceComplete?: () => void;
}

const PhoneUIBase: React.FC<PhoneUIProps> = ({ onSequenceComplete }) => {
  const [step, setStep] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const hasStartedRef = useRef(false);

  // Auto-scroll to bottom when step changes
  useEffect(() => {
    if (bottomRef.current) {
      // Small timeout to ensure layout is calculated after render
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 100);
    }
  }, [step]);

  // Play sound on message arrival
  useEffect(() => {
    // Steps 2, 4, 6 correspond to message bubbles appearing
    if ([2, 4, 6].includes(step)) {
      playNotificationSound();
    }
  }, [step]);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    // Timeline for chat sequence
    const timeline = [
      { time: 800, toStep: 1 },  // Typing...
      { time: 2300, toStep: 2 }, // Message 1
      { time: 3300, toStep: 3 }, // Typing...
      { time: 4800, toStep: 4 }, // Message 2
      { time: 5800, toStep: 5 }, // Typing...
      { time: 7800, toStep: 6 }, // Message 3 (Final)
      { time: 9300, toStep: 7 }, // Trigger completion (wait for read)
    ];

    const timeouts: ReturnType<typeof setTimeout>[] = [];

    timeline.forEach(({ time, toStep }) => {
      const id = setTimeout(() => {
        setStep(toStep);
        if (toStep === 7 && onSequenceComplete) {
          onSequenceComplete();
        }
      }, time);
      timeouts.push(id);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [onSequenceComplete]);

  return (
    <div className="relative w-[300px] md:w-[340px] h-[580px] bg-white rounded-[3rem] border-[8px] border-slate-100 shadow-2xl overflow-hidden mx-auto">
      {/* Outer rim shadow/reflection for realistic white phone */}
      <div className="absolute inset-0 rounded-[2.5rem] border border-slate-300 pointer-events-none z-50 opacity-50"></div>
      
      <style>{`
        @keyframes message-appear {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-message-appear {
          animation: message-appear 0.4s ease-out forwards;
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>

      {/* Notch & Status Bar */}
      <div className="absolute top-0 left-0 right-0 h-8 bg-slate-50 z-20 flex justify-between items-center px-6 pt-2">
        <span className="text-[10px] font-medium text-slate-800">19:42</span>
        <div className="flex space-x-1 text-slate-800">
          <Signal size={12} />
          <Wifi size={12} />
          <Battery size={12} />
        </div>
      </div>
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-200 rounded-b-xl z-20"></div>

      {/* Screen Content */}
      <div className="w-full h-full bg-slate-50 pt-14 px-4 pb-4 flex flex-col font-sans-jp relative">
        
        {/* Header - Modern/Clean */}
        <div className="flex items-center border-b border-slate-200 pb-2 mb-4 shrink-0 bg-slate-50/90 backdrop-blur-sm sticky top-0 z-10">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs text-slate-500 mr-3 font-medium">
            ?
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Unknown</p>
            <p className="text-[10px] text-slate-500 flex items-center">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1"></span>
              暗号化されています
            </p>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto space-y-4 scrollbar-hide pb-2">
          
          {/* Message 1 */}
          {step >= 2 && (
            <div className="flex flex-col items-start animate-message-appear">
              <div className="bg-white text-slate-800 border border-slate-200 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-sm font-medium shadow-sm">
                時計屋の叩きをやりませんか。
              </div>
              <span className="text-[10px] text-slate-400 mt-1 ml-1">19:38</span>
            </div>
          )}
          
          {/* Typing Indicator 1 */}
          {step === 1 && (
            <div className="animate-message-appear">
              <TypingIndicator />
            </div>
          )}

          {/* Message 2 */}
          {step >= 4 && (
            <div className="flex flex-col items-start animate-message-appear">
              <div className="bg-white text-slate-800 border border-slate-200 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-sm font-medium shadow-sm">
                …要は、保険金詐欺です。
              </div>
              <span className="text-[10px] text-slate-400 mt-1 ml-1">19:40</span>
            </div>
          )}

          {/* Typing Indicator 2 */}
          {step === 3 && (
            <div className="animate-message-appear">
               <TypingIndicator />
            </div>
          )}

          {/* Message 3 */}
          {step >= 6 && (
            <div className="flex flex-col items-start animate-message-appear">
              <div className="bg-white text-slate-800 border border-slate-200 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-sm font-medium shadow-sm relative overflow-hidden">
                <p>…捕まるリスクは低いです。</p>
                <p className="mt-2 pt-2 border-t border-dashed border-slate-200">
                  報酬は
                  <span className="text-red-600 font-bold text-base inline-block mx-1">
                    ４００万円
                  </span>
                  です
                </p>
              </div>
              <span className="text-[10px] text-slate-400 mt-1 ml-1">19:41</span>
            </div>
          )}

          {/* Typing Indicator 3 */}
          {step === 5 && (
            <div className="animate-message-appear">
               <TypingIndicator />
            </div>
          )}

          {/* Invisible element to scroll to */}
          <div ref={bottomRef} className="h-1" />
        </div>

        {/* Input Area (Visual only) */}
        <div className="mt-auto pt-2 flex items-center space-x-2 opacity-40 shrink-0 grayscale">
            <div className="w-6 h-6 rounded-full bg-slate-300"></div>
            <div className="flex-1 h-8 bg-slate-200 rounded-full"></div>
            <div className="w-6 h-6 rounded-full bg-slate-300"></div>
        </div>
      </div>
      
      {/* Screen Reflection/Gloss for Brightness */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/0 to-white/20 pointer-events-none z-30 rounded-[2.5rem]"></div>
    </div>
  );
};

export const PhoneUI = React.memo(PhoneUIBase);