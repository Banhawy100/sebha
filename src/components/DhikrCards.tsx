import React from 'react';
import { toArabicNumerals } from '../utils/date';
import { Sparkles } from 'lucide-react';

interface DhikrCardsProps {
  alhamdulillahCount: number;
  allahuakbarCount: number;
  subhanallahCount: number;
  onTapDhikr: (type: 'alhamdulillah' | 'allahuakbar' | 'subhanallah') => void;
  useArabicIndic: boolean;
}

export const DhikrCards: React.FC<DhikrCardsProps> = ({
  alhamdulillahCount,
  allahuakbarCount,
  subhanallahCount,
  onTapDhikr,
  useArabicIndic,
}) => {
  const items = [
    {
      id: 'alhamdulillah' as const,
      title: 'الْحَمْدُ لِلَّهِ',
      count: alhamdulillahCount,
      bgColor: 'from-emerald-950/80 to-stone-900/90',
      borderColor: 'border-emerald-500/40 hover:border-emerald-400',
      glowColor: 'hover:shadow-[0_8px_25px_rgba(16,185,129,0.25)]',
      textColor: 'text-emerald-300',
      countColor: 'from-emerald-200 to-teal-300',
    },
    {
      id: 'allahuakbar' as const,
      title: 'اللَّهُ أَكْبَرُ',
      count: allahuakbarCount,
      bgColor: 'from-amber-950/70 to-stone-900/90',
      borderColor: 'border-amber-500/40 hover:border-amber-400',
      glowColor: 'hover:shadow-[0_8px_25px_rgba(245,158,11,0.25)]',
      textColor: 'text-amber-300',
      countColor: 'from-amber-200 to-yellow-400',
    },
    {
      id: 'subhanallah' as const,
      title: 'سُبْحَانَ اللَّهِ',
      count: subhanallahCount,
      bgColor: 'from-teal-950/70 to-stone-900/90',
      borderColor: 'border-teal-500/40 hover:border-teal-400',
      glowColor: 'hover:shadow-[0_8px_25px_rgba(20,184,166,0.25)]',
      textColor: 'text-teal-300',
      countColor: 'from-teal-200 to-emerald-300',
    },
  ];

  return (
    <div className="w-full max-w-[360px] mx-auto px-0.5 my-0.5 shrink-0">
      {/* Section Header with Islamic divider */}
      <div className="flex items-center justify-center gap-1.5 mb-1">
        <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent flex-1" />
        <span className="text-[10px] font-semibold text-amber-300/85 tracking-normal flex items-center gap-1 font-['Cairo',sans-serif]">
          <Sparkles className="w-2 h-2 text-amber-400" />
          أذكار التسبيح الثلاثة
          <Sparkles className="w-2 h-2 text-amber-400" />
        </span>
        <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent flex-1" />
      </div>

      {/* 3 Rectangles Grid - Always 3 columns on mobile and desktop */}
      <div className="grid grid-cols-3 gap-1.5">
        {items.map((item, index) => {
          const isTarget33 = item.count % 33 === 0 && item.count > 0;

          return (
            <button
              key={item.id}
              id={`dhikr-card-${item.id}`}
              type="button"
              onClick={() => onTapDhikr(item.id)}
              className={`relative cursor-pointer select-none rounded-lg bg-gradient-to-b ${item.bgColor} border ${item.borderColor} p-1 text-center transition-all duration-75 active:scale-[0.95] active:brightness-110 shadow-sm ${item.glowColor} backdrop-blur-md flex flex-col justify-between min-h-[62px] sm:min-h-[68px] touch-manipulation`}
            >
              {/* Order number */}
              <div className="text-[8.5px] text-stone-400 font-mono pointer-events-none leading-none mb-0.5">
                {toArabicNumerals(index + 1, useArabicIndic)}
              </div>

              {/* Dhikr Title with proper font line-height so tashkeel is clear */}
              <div className="my-auto py-0.5 pointer-events-none">
                <h3
                  className={`font-['Amiri',serif] text-[13px] sm:text-sm font-bold ${item.textColor} drop-shadow-sm leading-normal`}
                >
                  {item.title}
                </h3>
              </div>

              {/* Counter Display Below the Rectangle Phrase */}
              <div className="mt-0.5 pt-0.5 border-t border-stone-800/80 bg-stone-950/90 rounded py-0.5 px-1 relative w-full pointer-events-none">
                <div className="flex items-center justify-center">
                  <span
                    className={`text-sm sm:text-base font-bold font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${item.countColor} leading-none`}
                  >
                    {toArabicNumerals(item.count, useArabicIndic)}
                  </span>
                </div>

                {/* Progress bar towards next 33 */}
                <div className="w-full bg-stone-800 h-1 rounded-full overflow-hidden mt-0.5">
                  <div
                    className="bg-amber-400 h-full transition-all duration-150"
                    style={{ width: `${((item.count % 33) / 33) * 100}%` }}
                  />
                </div>

                {isTarget33 && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-amber-500 text-stone-950 font-bold text-[8px] px-1 py-0.2 rounded-full shadow leading-none">
                    ٣٣
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

