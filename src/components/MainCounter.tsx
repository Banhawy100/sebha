import React from 'react';
import { toArabicNumerals } from '../utils/date';
import { Layers } from 'lucide-react';

interface MainCounterProps {
  totalCount: number;
  mainCount: number;
  alhamdulillahCount: number;
  allahuakbarCount: number;
  subhanallahCount: number;
  useArabicIndic: boolean;
}

export const MainCounter: React.FC<MainCounterProps> = ({
  totalCount,
  mainCount,
  alhamdulillahCount,
  allahuakbarCount,
  subhanallahCount,
  useArabicIndic,
}) => {
  // Common Islamic tasbih cycles are 33 beads lap
  const currentLap = Math.floor(totalCount / 33) + 1;
  const inCurrentLap = totalCount % 33;

  return (
    <div className="w-full max-w-[360px] mx-auto flex flex-col items-center select-none shrink-0">
      {/* Ornamental Frame - Engineered for mobile screens */}
      <div className="relative w-full bg-gradient-to-b from-stone-900/95 to-stone-950/95 border border-amber-500/35 rounded-xl p-2 shadow-[0_4px_16px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.12)] text-center backdrop-blur-md">
        
        {/* Card Header: Integrated badge and Lap counter in single neat row */}
        <div className="flex items-center justify-between w-full pb-1 border-b border-stone-800/80 mb-1 px-1">
          <div className="flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <Layers className="w-3 h-3 text-amber-400" />
            <span>عداد السبحة الإجمالي</span>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-stone-300">
            <span className="text-amber-400/90">الدورة:</span>
            <span className="font-bold text-stone-100">
              {toArabicNumerals(currentLap, useArabicIndic)}
            </span>
            <span className="font-mono text-amber-300 bg-stone-950 px-1 py-0.5 rounded border border-stone-800 text-[9px] font-semibold">
              {toArabicNumerals(inCurrentLap, useArabicIndic)}/٣٣
            </span>
          </div>
        </div>

        {/* Counter Display Screen */}
        <div className="bg-stone-950/95 rounded-lg border border-stone-800/90 py-1 px-2 shadow-inner relative overflow-hidden">
          {/* Subtle grid mesh background */}
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:10px_10px] opacity-10 pointer-events-none" />

          {/* Instant 0ms Total Counter Digit */}
          <div className="relative flex items-center justify-center my-0.5">
            <div className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-yellow-500 drop-shadow-[0_2px_8px_rgba(245,158,11,0.35)] leading-tight">
              {toArabicNumerals(totalCount, useArabicIndic)}
            </div>
          </div>

          {/* Lap Progress bar */}
          <div className="w-4/5 max-w-[200px] mx-auto bg-stone-800/80 h-1 rounded-full overflow-hidden my-1">
            <div
              className="bg-gradient-to-r from-emerald-500 via-amber-400 to-yellow-400 h-full transition-all duration-150"
              style={{ width: `${(inCurrentLap / 33) * 100}%` }}
            />
          </div>

          {/* Real-time breakdown of the 4 counters - perfectly balanced for mobile width */}
          <div className="pt-1.5 mt-1 border-t border-stone-800/70 grid grid-cols-4 gap-1 text-center">
            <div className="flex flex-col items-center bg-stone-900/90 py-0.5 px-0.5 rounded border border-stone-800">
              <span className="text-stone-400 text-[9px] leading-snug">السبحة</span>
              <span className="font-bold text-amber-300 font-mono text-[11px] mt-0.5 leading-none">
                {toArabicNumerals(mainCount, useArabicIndic)}
              </span>
            </div>
            <div className="flex flex-col items-center bg-emerald-950/40 py-0.5 px-0.5 rounded border border-emerald-900/40">
              <span className="text-emerald-300 text-[9px] leading-snug">الحمد لله</span>
              <span className="font-bold text-emerald-400 font-mono text-[11px] mt-0.5 leading-none">
                {toArabicNumerals(alhamdulillahCount, useArabicIndic)}
              </span>
            </div>
            <div className="flex flex-col items-center bg-amber-950/40 py-0.5 px-0.5 rounded border border-amber-900/40">
              <span className="text-amber-300 text-[9px] leading-snug">الله أكبر</span>
              <span className="font-bold text-amber-400 font-mono text-[11px] mt-0.5 leading-none">
                {toArabicNumerals(allahuakbarCount, useArabicIndic)}
              </span>
            </div>
            <div className="flex flex-col items-center bg-teal-950/40 py-0.5 px-0.5 rounded border border-teal-900/40">
              <span className="text-teal-300 text-[9px] leading-snug">سبحان الله</span>
              <span className="font-bold text-teal-400 font-mono text-[11px] mt-0.5 leading-none">
                {toArabicNumerals(subhanallahCount, useArabicIndic)}
              </span>
            </div>
          </div>
        </div>

        {/* Decorative corner ornaments */}
        <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-amber-400/40 rounded-tr pointer-events-none" />
        <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-amber-400/40 rounded-tl pointer-events-none" />
        <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-amber-400/40 rounded-br pointer-events-none" />
        <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-amber-400/40 rounded-bl pointer-events-none" />
      </div>
    </div>
  );
};

